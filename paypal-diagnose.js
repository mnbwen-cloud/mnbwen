/* ============================================================
   PayPal 按钮诊断脚本 — 粘贴到浏览器 Console (F12) 即可运行
   ============================================================ */
(async function paypalDiagnose(){
  const log = (...a) => console.log('%c[PayPal Diag]', 'color:#FF5B2E;font-weight:bold', ...a);
  const warn = (...a) => console.warn('%c[PayPal Diag]', 'color:#FEBC2E;font-weight:bold', ...a);
  const err = (...a) => console.error('%c[PayPal Diag]', 'color:#FF5B2E;font-weight:bold', ...a);

  log('开始诊断...', location.href);

  /* 1. 检测 PayPal 全局对象 */
  log('1️⃣ PayPal SDK 全局对象:');
  log('   typeof paypal =', typeof paypal);
  log('   paypal.Buttons =', typeof paypal !== 'undefined' ? typeof paypal.Buttons : 'N/A');

  /* 2. 检测 SDK <script> 标签 */
  const sdkScript = document.querySelector('script[src*="paypal.com/sdk/js"]');
  log('2️⃣ SDK 脚本标签:');
  if (sdkScript) {
    log('   src =', sdkScript.src);
    log('   async =', sdkScript.async, ' defer =', sdkScript.defer);
    log('   data-sdk-integration-source =', sdkScript.getAttribute('data-sdk-integration-source'));
  } else {
    err('   ❌ 未找到 PayPal SDK <script> 标签！');
  }

  /* 3. 提取 client-id 并校验格式 */
  const cid = sdkScript && (sdkScript.src.match(/client-id=([^&]+)/) || [])[1];
  log('3️⃣ Client ID 校验:');
  log('   client-id =', cid);
  if (cid) {
    const isLiveFormat = /^A[A-Za-z0-9]{78,82}$/.test(cid);
    const isSandboxFormat = /^A[A-Za-z0-9]{78,82}$/.test(cid);
    log('   长度 =', cid.length, '(标准 80 字符)');
    log('   首字符 =', cid[0], '(标准应以 "A" 开头)');
    if (cid.startsWith('BAA')) {
      err('   ❌ 疑似格式错误：以 "BAA" 开头可能是 Access Token，不是 Client ID！');
      err('   👉 请到 https://developer.paypal.com/dashboard/applications/live');
      err('      进入你的 App → 复制 "Client ID" (不是 Secret, 也不是 Token)');
    } else if (cid.startsWith('A')) {
      log('   ✅ 格式正常');
    } else {
      warn('   ⚠️ 格式可疑，请检查');
    }
  }

  /* 4. 实际尝试加载 SDK (网络可达性测试) */
  log('4️⃣ 测试 PayPal SDK 网络可达性...');
  try {
    const t0 = performance.now();
    const resp = await fetch(sdkScript.src, { method: 'GET', mode: 'no-cors' });
    const t1 = performance.now();
    log(`   ✅ 网络可达 (${Math.round(t1-t0)}ms), status =`, resp.status, resp.type);
  } catch (e) {
    err('   ❌ 无法访问 PayPal SDK:', e.message);
    err('   👉 检查 VPN/网络是否真的能访问 paypal.com');
  }

  /* 5. 检查渲染容器 */
  log('5️⃣ 渲染容器状态:');
  const containers = document.querySelectorAll('.paypal-sdk-container');
  log('   容器数量 =', containers.length);
  containers.forEach((c, i) => {
    const wrap = c.closest('.paypal-btn-wrap');
    const planId = c.getAttribute('data-plan-id');
    log(`   [${i}] id=${c.id}, plan_id=${planId}`);
    log(`       ready=${wrap?.classList.contains('paypal-sdk-ready')}, failed=${wrap?.classList.contains('paypal-sdk-failed')}`);
    log(`       子元素数量=${c.children.length}, innerHTML 长度=${c.innerHTML.length}`);
    if (c.children.length > 0) {
      log(`       首个子元素: <${c.children[0].tagName.toLowerCase()} class="${c.children[0].className}">`);
    }
  });

  /* 6. 检查 fallback 按钮 */
  const fallbacks = document.querySelectorAll('.paypal-btn-fallback');
  log('6️⃣ Fallback 按钮:', fallbacks.length, '个');

  /* 7. 尝试手动渲染 */
  if (typeof paypal !== 'undefined' && paypal.Buttons && containers.length > 0) {
    log('7️⃣ 尝试手动渲染 Pro 按钮...');
    const target = containers[0];
    const planId = target.getAttribute('data-plan-id');
    const wrap = target.closest('.paypal-btn-wrap');
    try {
      wrap.classList.add('paypal-sdk-ready');
      await paypal.Buttons({
        style: { layout: 'vertical', color: 'gold', shape: 'rect', label: 'paypal', height: 40 },
        createSubscription: (data, actions) => actions.subscription.create({ plan_id: planId }),
        onApprove: (data) => log('✅ onApprove:', data.subscriptionID),
        onError: (e) => err('❌ onError:', e),
        onCancel: () => warn('用户取消'),
      }).render('#' + target.id);
      log('   ✅ 手动渲染成功！按钮应该已显示');
    } catch (e) {
      err('   ❌ 手动渲染失败:', e.message);
    }
  } else {
    warn('7️⃣ 跳过手动渲染 (SDK 未就绪或无容器)');
  }

  /* 8. 总结 */
  log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  if (typeof paypal === 'undefined') {
    err('诊断结论: SDK 未加载');
    err('最可能原因:');
    err('  • Client ID 格式错误 (BAA 开头 → 应为 A 开头)');
    err('  • VPN 实际未生效，无法访问 paypal.com');
    err('  • 浏览器扩展拦截了 paypal 脚本');
  } else if (containers.length === 0) {
    err('诊断结论: 容器不存在，检查 HTML');
  } else if (containers[0].children.length === 0) {
    warn('诊断结论: SDK 已加载但按钮未渲染');
  } else {
    log('✅ 诊断结论: 一切正常');
  }
  log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
})();
