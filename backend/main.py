#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import io
import logging.config
import time
from contextlib import asynccontextmanager

import soundfile as sf
import torch
import uvicorn
import yaml
from espnet2.bin.tts_inference import Text2Speech
from espnet2.utils.types import str_or_none
from fastapi import FastAPI, Form, Response
from fastapi.middleware.cors import CORSMiddleware
from starlette.middleware.base import BaseHTTPMiddleware
from starlette.requests import Request

# @title Choose Japanese model { run: "auto" }
lang = "Japanese"
tag = "kan-bayashi/jsut_full_band_vits_prosody"  # @param ["kan-bayashi/jsut_tacotron2", "kan-bayashi/jsut_transformer", "kan-bayashi/jsut_fastspeech", "kan-bayashi/jsut_fastspeech2", "kan-bayashi/jsut_conformer_fastspeech2", "kan-bayashi/jsut_conformer_fastspeech2_accent", "kan-bayashi/jsut_conformer_fastspeech2_accent_with_pause", "kan-bayashi/jsut_vits_accent_with_pause", "kan-bayashi/jsut_full_band_vits_accent_with_pause", "kan-bayashi/jsut_tacotron2_prosody", "kan-bayashi/jsut_transformer_prosody", "kan-bayashi/jsut_conformer_fastspeech2_tacotron2_prosody", "kan-bayashi/jsut_vits_prosody", "kan-bayashi/jsut_full_band_vits_prosody", "kan-bayashi/jvs_jvs010_vits_prosody", "kan-bayashi/tsukuyomi_full_band_vits_prosody"] {type:"string"}
vocoder_tag = "none"  # @param ["none", "parallel_wavegan/jsut_parallel_wavegan.v1", "parallel_wavegan/jsut_multi_band_melgan.v2", "parallel_wavegan/jsut_style_melgan.v1", "parallel_wavegan/jsut_hifigan.v1"] {type:"string"}

# Global variable to store the TTS model
text2speech = None


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Load the model
    global text2speech

    text2speech = Text2Speech.from_pretrained(
        model_tag=str_or_none(tag),
        vocoder_tag=str_or_none(vocoder_tag),
        device="cpu",
        # Only for Tacotron 2 & Transformer
        threshold=0.5,
        # Only for Tacotron 2
        minlenratio=0.0,
        maxlenratio=10.0,
        use_att_constraint=False,
        backward_window=1,
        forward_window=3,
        # Only for FastSpeech & FastSpeech2 & VITS
        speed_control_alpha=1.0,
        # Only for VITS
        noise_scale=0.333,
        noise_scale_dur=0.333,
    )
    logging.info("model loaded")

    yield

    # Shutdown: Clean up resources if needed
    text2speech = None


app = FastAPI(lifespan=lifespan)

with open("logging.config", "r") as a_file:
    config = yaml.safe_load(a_file)
    logging.config.dictConfig(config)

logger = logging.getLogger(__name__)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class RequestLogMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request: Request, call_next):
        logger.info("incoming request: %s %s", request.method, request.url.path)
        response = await call_next(request)
        logger.info(
            "response: %s %s -> %s",
            request.method,
            request.url.path,
            response.status_code,
        )
        return response


app.add_middleware(RequestLogMiddleware)


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/tts")
def tts(text: str = Form(...)):
    logger.info("tts request start: %r", text[:50])
    t0 = time.perf_counter()
    with torch.no_grad():
        wav = text2speech(text)["wav"]
    elapsed = time.perf_counter() - t0
    logger.info("tts inference done in %.1fs, %s samples", elapsed, wav.shape[-1])

    buf = io.BytesIO()
    sf.write(buf, wav.view(-1).cpu().numpy(), text2speech.fs, format="WAV")
    buf.seek(0)
    logger.info("response: %s bytes", len(buf.getvalue()))
    return Response(content=buf.read(), media_type="audio/wav")


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
