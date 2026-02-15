# TTS (Text-to-Speech) Application

音声合成アプリケーションです。FastAPIバックエンドとReactフロントエンドで構成されています。

## Docker Composeを使用

```bash
# コンテナをビルドして起動
docker-compose up --build

# バックグラウンドで実行
docker-compose up -d --build

# コンテナを停止
docker-compose down
```

## アクセス方法

- **Frontend**: <http://localhost:5173>
- **Backend API**: <http://localhost:8000>
- **API Documentation**: <http://localhost:8000/docs>

## 開発

### Backend (FastAPI)

- ポート: 8000
- ホットリロード対応
- ログ設定: `logging.config`ファイルで管理

### Frontend (React + TypeScript + Vite)

- ポート: 5173
- ホットリロード対応
- Tailwind CSS使用

## ファイル構成

```txt
tts/
├── backend/           # FastAPIバックエンド
│   ├── main.py       # メインアプリケーション
│   ├── Dockerfile    # Backend用コンテナ設定
│   └── pyproject.toml # Python依存関係
├── frontend/         # Reactフロントエンド
│   ├── src/          # ソースコード
│   ├── Dockerfile    # Frontend用コンテナ設定
│   └── package.json  # Node.js依存関係
├── .devcontainer/    # Dev Container設定
├── docker-compose.yml # コンテナ管理設定
└── README.md         # このファイル
```
