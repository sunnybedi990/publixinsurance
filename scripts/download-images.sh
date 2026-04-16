#!/bin/bash

# Script to download all images from publixinsurance.com
# Usage: ./download-images.sh

OUTPUT_DIR="/Users/sunnybedi/Documents/publix_insurance/website/public/images"
BASE_URL="https://www.publixinsurance.com"

cd "$OUTPUT_DIR"

echo "========================================"
echo "Downloading images from publixinsurance.com"
echo "========================================"

# Logo and branding
echo ">> Downloading logo and branding..."
curl -sL "${BASE_URL}/uploads/1/2/6/1/126171938/published/publix.png" -o logo.png
curl -sL "${BASE_URL}/uploads/1/2/6/1/126171938/publix-pic_orig.png" -o office-team.png

# Main hero/slideshow images
echo ">> Downloading hero images..."
curl -sL "${BASE_URL}/uploads/1/2/6/1/126171938/background-images/1928251627.jpeg" -o hero-background.jpg
curl -sL "${BASE_URL}/uploads/1/2/6/1/126171938/truck.jpg" -o hero-trucking.jpg
curl -sL "${BASE_URL}/uploads/1/2/6/1/126171938/business-insurance-pic_2.jpg" -o hero-business.jpg
curl -sL "${BASE_URL}/uploads/1/2/6/1/126171938/pay.jpg" -o hero-payment.jpg
curl -sL "${BASE_URL}/uploads/1/2/6/1/126171938/commauto2-orig1.jpg" -o hero-commercial-auto.jpg

# Page-specific images (from individual insurance pages)
echo ">> Downloading page-specific images..."
curl -sL "${BASE_URL}/uploads/1/2/6/1/126171938/editor/4348291_5.jpg" -o page-auto.jpg
curl -sL "${BASE_URL}/uploads/1/2/6/1/126171938/6025507_5.jpg" -o page-home.jpg
curl -sL "${BASE_URL}/uploads/1/2/6/1/126171938/2657337_5.jpg" -o page-life.jpg
curl -sL "${BASE_URL}/uploads/1/2/6/1/126171938/5814538_9.jpg" -o page-commercial.jpg
curl -sL "${BASE_URL}/uploads/1/2/6/1/126171938/___1317204.jpg" -o page-renters.jpg
curl -sL "${BASE_URL}/uploads/1/2/6/1/126171938/flood-insurance_orig.png" -o page-flood.png
curl -sL "${BASE_URL}/uploads/1/2/6/1/126171938/2141577_5.jpg" -o page-motorcycle.jpg
curl -sL "${BASE_URL}/uploads/1/2/6/1/126171938/9588332_5.jpg" -o page-umbrella.jpg
curl -sL "${BASE_URL}/uploads/1/2/6/1/126171938/alamba1020_1_orig.jpg" -o page-about.jpg
curl -sL "${BASE_URL}/uploads/1/2/6/1/126171938/5814538_8.jpg" -o page-bop.jpg

# Icons
echo ">> Downloading icons..."
curl -sL "${BASE_URL}/uploads/1/2/6/1/126171938/trucking-orig1_orig.png" -o icon-trucking.png
curl -sL "${BASE_URL}/uploads/1/2/6/1/126171938/comm_1_orig.png" -o icon-commercial.png
curl -sL "${BASE_URL}/uploads/1/2/6/1/126171938/ins_orig.png" -o icon-personal.png

# Business images
echo ">> Downloading business images..."
curl -sL "${BASE_URL}/uploads/1/2/6/1/126171938/business_orig.jpg" -o business-laptop.jpg

# Carrier logos
echo ">> Downloading carrier logos..."
curl -sL "${BASE_URL}/uploads/1/2/6/1/126171938/____7149097.jpg" -o carrier-progressive.jpg
curl -sL "${BASE_URL}/uploads/1/2/6/1/126171938/nationwide_11.png" -o carrier-nationwide.png
curl -sL "${BASE_URL}/uploads/1/2/6/1/126171938/____6539807.jpg" -o carrier-stateauto.jpg
curl -sL "${BASE_URL}/uploads/1/2/6/1/126171938/____8760429.jpg" -o carrier-travelers.jpg
curl -sL "${BASE_URL}/uploads/1/2/6/1/126171938/the-hartford_4.jpg" -o carrier-hartford.jpg

# Service area and misc
echo ">> Downloading misc images..."
curl -sL "${BASE_URL}/uploads/1/2/6/1/126171938/mapchart-mapppppp_orig.png" -o service-map.png
curl -sL "${BASE_URL}/uploads/1/2/6/1/126171938/epaypolicy-paynow-1_orig.png" -o epay-button.png
curl -sL "${BASE_URL}/uploads/1/2/6/1/126171938/published/napta-logo.png" -o napta-logo.png
curl -sL "${BASE_URL}/uploads/1/2/6/1/126171938/insurance-specialist-network-logo_orig.png" -o logo-isn.png

echo ""
echo "========================================"
echo "Download complete!"
echo "========================================"
echo ""
echo "Images saved to: $OUTPUT_DIR"
echo ""
ls -la "$OUTPUT_DIR" | grep -E '\.(jpg|jpeg|png|gif)$'
