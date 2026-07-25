#!/bin/bash
# PayPal Subscriptions API — 创建产品 + 两个订阅计划
# 沙箱环境，凭证来自刚创建的 paper-to-md App

CLIENT_ID="BAAZjja_XaMh_ayOpUvHS5QVRCHKls9gHa9RCKoXF3rHZ7iIVdKQUasE_vCaDpEyHw0TjaJgAKJjYIxgPg"
SECRET="EDh43vdcPXLBSJmuJECZkS0LAueuxzyHdEFt8dDGloRuHbxS9rETFI4n4deN5qd8cW2Eu7cvNZhnSE-u"
API_BASE="https://api-m.sandbox.paypal.com"

echo "=== 1. 获取 Access Token ==="
TOKEN_RESP=$(curl -s -X POST "$API_BASE/v1/oauth2/token" \
  -u "$CLIENT_ID:$SECRET" \
  -d "grant_type=client_credentials")
echo "$TOKEN_RESP" | head -c 500
echo ""
ACCESS_TOKEN=$(echo "$TOKEN_RESP" | grep -o '"access_token":"[^"]*"' | cut -d'"' -f4)

if [ -z "$ACCESS_TOKEN" ]; then
  echo "❌ 获取 access_token 失败"
  exit 1
fi
echo "✅ access_token: ${ACCESS_TOKEN:0:30}..."
echo ""

echo "=== 2. 创建产品: Paper to Markdown Pro ==="
PRODUCT_RESP=$(curl -s -X POST "$API_BASE/v1/catalogs/products" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Paper to Markdown Subscription",
    "description": "PDF/Image to Markdown conversion service — Pro and API plans",
    "type": "SERVICE",
    "category": "SOFTWARE",
    "image_url": "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=document%20conversion%20service%20logo&image_size=square"
  }')
echo "$PRODUCT_RESP" | head -c 500
echo ""
PRODUCT_ID=$(echo "$PRODUCT_RESP" | grep -o '"id":"PROD-[^"]*"' | cut -d'"' -f4)
if [ -z "$PRODUCT_ID" ]; then
  echo "❌ 创建产品失败"
  exit 1
fi
echo "✅ product_id: $PRODUCT_ID"
echo ""

echo "=== 3. 创建 Pro 订阅计划 (\$9/month) ==="
PRO_PLAN_RESP=$(curl -s -X POST "$API_BASE/v1/billing/plans" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d "{
    \"product_id\": \"$PRODUCT_ID\",
    \"name\": \"Pro Plan\",
    \"description\": \"Pro plan — unlimited conversions, priority queue, \$9/month\",
    \"status\": \"ACTIVE\",
    \"billing_cycles\": [{
      \"frequency\": {\"interval_unit\": \"MONTH\", \"interval_count\": 1},
      \"tenure_type\": \"REGULAR\",
      \"sequence\": 1,
      \"total_cycles\": 0,
      \"pricing_scheme\": {\"fixed_price\": {\"value\": \"9.00\", \"currency_code\": \"USD\"}}
    }],
    \"payment_preferences\": {
      \"auto_bill_outstanding\": true,
      \"setup_fee\": {\"value\": \"0\", \"currency_code\": \"USD\"},
      \"setup_fee_failure_action\": \"CONTINUE\",
      \"payment_failure_threshold\": 2
    }
  }")
echo "$PRO_PLAN_RESP" | head -c 500
echo ""
PRO_PLAN_ID=$(echo "$PRO_PLAN_RESP" | grep -o '"id":"P-[^"]*"' | cut -d'"' -f4)
echo "✅ pro_plan_id: $PRO_PLAN_ID"
echo ""

echo "=== 4. 创建 API 订阅计划 (\$29/month) ==="
API_PLAN_RESP=$(curl -s -X POST "$API_BASE/v1/billing/plans" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d "{
    \"product_id\": \"$PRODUCT_ID\",
    \"name\": \"API Plan\",
    \"description\": \"API plan — full API access, batch processing, \$29/month\",
    \"status\": \"ACTIVE\",
    \"billing_cycles\": [{
      \"frequency\": {\"interval_unit\": \"MONTH\", \"interval_count\": 1},
      \"tenure_type\": \"REGULAR\",
      \"sequence\": 1,
      \"total_cycles\": 0,
      \"pricing_scheme\": {\"fixed_price\": {\"value\": \"29.00\", \"currency_code\": \"USD\"}}
    }],
    \"payment_preferences\": {
      \"auto_bill_outstanding\": true,
      \"setup_fee\": {\"value\": \"0\", \"currency_code\": \"USD\"},
      \"setup_fee_failure_action\": \"CONTINUE\",
      \"payment_failure_threshold\": 2
    }
  }")
echo "$API_PLAN_RESP" | head -c 500
echo ""
API_PLAN_ID=$(echo "$API_PLAN_RESP" | grep -o '"id":"P-[^"]*"' | cut -d'"' -f4)
echo "✅ api_plan_id: $API_PLAN_ID"
echo ""

echo ""
echo "=========================================="
echo "🎉 PayPal 订阅计划创建完成！"
echo "=========================================="
echo "Client ID:    $CLIENT_ID"
echo "Product ID:   $PRODUCT_ID"
echo "Pro Plan ID:  $PRO_PLAN_ID  (\$9/month)"
echo "API Plan ID:  $API_PLAN_ID  (\$29/month)"
echo "=========================================="
echo ""
echo "请把上面的两个 Plan ID 发给 Claude，他会更新到 design-d.html 中"
