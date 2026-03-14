#!/usr/bin/env bash
set -euo pipefail

# ============================================
# Deploy Hotel Booking to Google Cloud Run
# ============================================
# Prerequisites:
#   1. Install gcloud CLI: https://cloud.google.com/sdk/docs/install
#   2. Run: gcloud auth login
#   3. Run: gcloud config set project YOUR_PROJECT_ID
#
# Usage:
#   chmod +x deploy.sh
#   ./deploy.sh
# ============================================

# Configuration — change these as needed
PROJECT_ID="${GCP_PROJECT_ID:-$(gcloud config get-value project 2>/dev/null)}"
REGION="${GCP_REGION:-us-central1}"
SERVICE_NAME="${SERVICE_NAME:-hotel-booking}"
IMAGE_NAME="gcr.io/${PROJECT_ID}/${SERVICE_NAME}"

if [ -z "$PROJECT_ID" ] || [ "$PROJECT_ID" = "(unset)" ]; then
  echo "❌ No GCP project set."
  echo "   Run: gcloud config set project YOUR_PROJECT_ID"
  echo "   Or:  export GCP_PROJECT_ID=your-project-id"
  exit 1
fi

echo "🚀 Deploying to Google Cloud Run"
echo "   Project:  $PROJECT_ID"
echo "   Region:   $REGION"
echo "   Service:  $SERVICE_NAME"
echo ""

# Enable required APIs
echo "📦 Enabling required GCP APIs..."
gcloud services enable run.googleapis.com containerregistry.googleapis.com cloudbuild.googleapis.com --project="$PROJECT_ID"

# Build and push using Cloud Build (no local Docker needed)
echo "🔨 Building container with Cloud Build..."
gcloud builds submit \
  --tag "$IMAGE_NAME" \
  --project="$PROJECT_ID" \
  --timeout=600

# Deploy to Cloud Run
echo "🌐 Deploying to Cloud Run..."
gcloud run deploy "$SERVICE_NAME" \
  --image "$IMAGE_NAME" \
  --platform managed \
  --region "$REGION" \
  --allow-unauthenticated \
  --port 8080 \
  --memory 512Mi \
  --cpu 1 \
  --min-instances 0 \
  --max-instances 3 \
  --project="$PROJECT_ID"

# Get the URL
URL=$(gcloud run services describe "$SERVICE_NAME" --region="$REGION" --project="$PROJECT_ID" --format="value(status.url)")

echo ""
echo "✅ Deployment complete!"
echo "🌍 Live URL: $URL"
