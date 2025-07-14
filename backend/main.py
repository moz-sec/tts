#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import io
import logging.config
from contextlib import asynccontextmanager

import soundfile as sf
import torch
import yaml
from espnet2.bin.tts_inference import Text2Speech
from espnet2.utils.types import str_or_none
from fastapi import FastAPI, Form, Response
from fastapi.middleware.cors import CORSMiddleware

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


@app.post("/tts")
def tts(text: str = Form(...)):
    logging.info(f"request: {text}")
    with torch.no_grad():
        wav = text2speech(text)["wav"]

    buf = io.BytesIO()
    sf.write(buf, wav.view(-1).cpu().numpy(), text2speech.fs, format="WAV")
    buf.seek(0)
    logging.info(f"response: {len(wav)} bytes")
    return Response(content=buf.read(), media_type="audio/wav")


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="0.0.0.0", port=8000)
