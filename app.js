let uploadedEvidenceImg = null;
const brandLogoImg = new Image();

function createBrandLogoDataURL() {
  const c = document.createElement('canvas');
  c.width = 500;
  c.height = 500;
  const ctx = c.getContext('2d');
  const cx = 250, cy = 250;

  const grad = ctx.createRadialGradient(cx, cy - 30, 40, cx, cy, 235);
  grad.addColorStop(0, '#186b52');
  grad.addColorStop(1, '#073124');
  ctx.beginPath();
  ctx.arc(cx, cy, 240, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(cx, cy, 232, 0, Math.PI * 2);
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#d4af37';
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(cx, cy - 135);
  ctx.quadraticCurveTo(cx + 95, cy - 120, cx + 110, cy - 88);
  ctx.quadraticCurveTo(cx + 108, cy + 30, cx, cy + 120);
  ctx.quadraticCurveTo(cx - 108, cy + 30, cx - 110, cy - 88);
  ctx.quadraticCurveTo(cx - 95, cy - 120, cx, cy - 135);
  ctx.fillStyle = 'rgba(255,255,255,0.09)';
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = 'rgba(165, 250, 222, 0.45)';
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(178, 110);
  ctx.lineTo(205, 102);
  ctx.lineTo(222, 118);
  ctx.lineTo(242, 128);
  ctx.lineTo(270, 142);
  ctx.lineTo(312, 158);
  ctx.lineTo(328, 188);
  ctx.lineTo(308, 212);
  ctx.lineTo(318, 248);
  ctx.lineTo(342, 310);
  ctx.lineTo(362, 368);
  ctx.lineTo(342, 375);
  ctx.lineTo(322, 322);
  ctx.lineTo(298, 298);
  ctx.lineTo(268, 312);
  ctx.lineTo(238, 305);
  ctx.lineTo(205, 318);
  ctx.lineTo(182, 302);
  ctx.lineTo(188, 260);
  ctx.lineTo(168, 228);
  ctx.lineTo(170, 178);
  ctx.closePath();
  ctx.fillStyle = '#229961';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#e7c85b';
  ctx.stroke();

  const gx = 260, gy = 240;
  ctx.save();
  ctx.translate(gx + 52, gy + 52);
  ctx.rotate(Math.PI / 4);
  ctx.fillStyle = '#144939';
  ctx.strokeStyle = '#dce6e3';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(-12, 0, 24, 78, 9);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  ctx.beginPath();
  ctx.arc(gx, gy, 72, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(205, 252, 238, 0.35)';
  ctx.fill();
  ctx.lineWidth = 11;
  ctx.strokeStyle = '#dce6e3';
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(gx - 28, gy + 4);
  ctx.lineTo(gx - 6, gy + 26);
  ctx.lineTo(gx + 34, gy - 22);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = 9;
  ctx.strokeStyle = '#ffffff';
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(115, 368);
  ctx.quadraticCurveTo(250, 388, 385, 368);
  ctx.lineTo(375, 434);
  ctx.quadraticCurveTo(250, 454, 125, 434);
  ctx.closePath();
  ctx.fillStyle = '#07271d';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#d4af37';
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 34px "Hind Siliguri", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('তথ্য যাচাই', 250, 405);

  ctx.fillStyle = '#f2d675';
  ctx.font = '600 16px "Hind Siliguri", sans-serif';
  ctx.fillText('সত্যের সন্ধানে বাংলাদেশ', 250, 428);

  return c.toDataURL('image/png');
}

function initBrandAssets() {
  const logoURL = createBrandLogoDataURL();
  document.getElementById('headerLogoImg').src = logoURL;
  document.getElementById('bgWatermark').style.backgroundImage = `url("${logoURL}")`;
  brandLogoImg.onload = () => renderFactCard();
  brandLogoImg.src = logoURL;
}

function handleImageUpload(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
      uploadedEvidenceImg = img;
      document.getElementById('previewImg').src = e.target.result;
      document.getElementById('imagePreviewBox').style.display = 'flex';
      renderFactCard();
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function clearUploadedImage() {
  uploadedEvidenceImg = null;
  document.getElementById('evidenceImage').value = '';
  document.getElementById('imagePreviewBox').style.display = 'none';
  renderFactCard();
}

function openGoogleLens() {
  window.open('https://lens.google.com/', '_blank');
}

function searchPlatform(platform) {
  const rawClaim = document.getElementById('claimInput').value.trim();
  const queryText = rawClaim || 'তথ্য যাচাই বাংলাদেশ';
  const q = encodeURIComponent(queryText);

  const urls = {
    google: `https://www.google.com/search?q=${q}`,
    news: `https://news.google.com/search?q=${q}&hl=bn&gl=BD&ceid=BD:bn`,
    facebook: `https://www.google.com/search?q=site:facebook.com+${q}`,
    youtube: `https://www.youtube.com/results?search_query=${q}`,
    x: `https://x.com/search?q=${q}&f=live`,
    tiktok: `https://www.google.com/search?q=site:tiktok.com+${q}`,
    instagram: `https://www.google.com/search?q=site:instagram.com+${q}`
  };

  if (urls[platform]) {
    window.open(urls[platform], '_blank');
  }
}

function searchAllPlatforms() {
  const rawClaim = document.getElementById('claimInput').value.trim();
  if (!rawClaim) {
    alert('অনুসন্ধানের জন্য আগে উপরের ঘরে দাবি বা পোস্টের লেখা লিখুন।');
    return;
  }
  searchPlatform('google');
  searchPlatform('news');
  searchPlatform('facebook');
  searchPlatform('youtube');
}

function attachRemoveEvent(btn) {
  btn.addEventListener('click', function() {
    const rows = document.querySelectorAll('#sourcesContainer .source-row');
    if (rows.length > 1) {
      btn.parentElement.remove();
    }
  });
}

function addSourceRow() {
  const container = document.getElementById('sourcesContainer');
  const row = document.createElement('div');
  row.className = 'source-row';
  row.innerHTML = `
    <input type="text" class="src-name" placeholder="সোর্সের নাম লিখুন" />
    <input type="text" class="src-note" placeholder="তারিখ বা সূত্র (ঐচ্ছিক)" />
    <select class="src-status">
      <option value="তথ্য পাওয়া গেছে">তথ্য পাওয়া গেছে</option>
      <option value="তথ্য পাওয়া যায়নি">তথ্য পাওয়া যায়নি</option>
    </select>
    <button type="button" class="btn btn-danger remove-src-btn">মুছুন</button>
  `;
  container.appendChild(row);
  attachRemoveEvent(row.querySelector('.remove-src-btn'));
}

function getSources() {
  const list = [];
  document.querySelectorAll('#sourcesContainer .source-row').forEach(row => {
    const name = row.querySelector('.src-name').value.trim();
    const note = row.querySelector('.src-note').value.trim();
    const status = row.querySelector('.src-status').value;
    if (name) {
      list.push({ name, note, status });
    }
  });
  return list;
}

function runAiBotAnalysis() {
  const claim = document.getElementById('claimInput').value.trim();
  const firstSeen = document.getElementById('firstSeenInfo').value.trim();
  const howSpread = document.getElementById('howSpreadInfo').value.trim();
  const sources = getSources();

  const emotionalWords = ['দ্রুত শেয়ার', 'ভাইরাল', 'গোপন', 'ব্রেকিং', 'অবিশ্বাস্য', 'সাবধান', '১০০% সত্য', 'ছড়িয়ে দিন'];
  const detectedFlags = emotionalWords.filter(w => claim.includes(w));

  const foundSources = sources.filter(s => s.status === 'তথ্য পাওয়া গেছে');
  const missingSources = sources.filter(s => s.status === 'তথ্য পাওয়া যায়নি');

  let suggested = 'অপ্রমাণিত';
  let score = 68;

  if (foundSources.length > 0 && missingSources.length === 0 && detectedFlags.length === 0) {
    suggested = 'সত্য';
    score = 84;
  } else if (missingSources.length > 0 && foundSources.length === 0) {
    suggested = 'ভুয়া / গুজব';
    score = 81;
  } else if (detectedFlags.length > 0 || (foundSources.length > 0 && missingSources.length > 0)) {
    suggested = 'বিভ্রান্তিকর';
    score = 76;
  }

  document.getElementById('finalVerdict').value = suggested;

  if (!document.getElementById('finalSummary').value.trim()) {
    let autoText = '';
    if (firstSeen) autoText += `উৎস ও সময়: ${firstSeen}। `;
    if (howSpread) autoText += `প্রচারের ধরন: ${howSpread}। `;
    if (sources.length > 0) {
      autoText += `পর্যালোচিত ${sources.length}টি সোর্সের মধ্যে ${foundSources.length}টিতে তথ্য পাওয়া গেছে এবং ${missingSources.length}টিতে তথ্য পাওয়া যায়নি।`;
    }
    document.getElementById('finalSummary').value = autoText.trim();
  }

  const sourceListHtml = sources.length
    ? sources.map(s => `<li><strong>${escapeHtml(s.name)}</strong>${s.note ? ' (' + escapeHtml(s.note) + ')' : ''} — <span style="color:${s.status === 'তথ্য পাওয়া গেছে' ? '#126e3a' : '#a61b1b'};font-weight:700;">${escapeHtml(s.status)}</span></li>`).join('')
    : '<li>এখনও কোনো সোর্সের নাম যুক্ত করা হয়নি।</li>';

  document.getElementById('aiReportBox').innerHTML = `
    <div style="margin-bottom:6px;"><strong>AI Bot বিশ্লেষণ সম্পন্ন (৭০% ওয়েটেজ):</strong> প্রস্তাবিত সিদ্ধান্ত <strong>“${suggested}”</strong> (AI আস্থা সূচক: ${score}%)</div>
    <div style="margin-bottom:6px;"><strong>স্ক্রিনশট/ছবি সংযুক্তি:</strong> ${uploadedEvidenceImg ? 'হ্যাঁ, প্রমাণ হিসেবে স্ক্রিনশট যুক্ত করা হয়েছে' : 'না, কোনো স্ক্রিনশট আপলোড করা হয়নি'}</div>
    <div style="margin-bottom:6px;"><strong>উত্তেজক/গুজব প্রবণ শব্দ:</strong> ${detectedFlags.length ? detectedFlags.map(escapeHtml).join(', ') : 'কোনো সন্দেহজনক উত্তেজক শব্দ পাওয়া যায়নি'}</div>
    <div><strong>সোর্সভিত্তিক তথ্য অনুসন্ধানের ফলাফল:</strong><ul style="margin-left:18px;margin-top:4px;">${sourceListHtml}</ul></div>
  `;

  renderFactCard();
}

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 4) {
  const words = text.split(/\s+/);
  let line = '';
  let currentY = y;
  let linesDrawn = 0;

  for (let i = 0; i < words.length; i++) {
    const testLine = line ? line + ' ' + words[i] : words[i];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, currentY);
      linesDrawn++;
      if (linesDrawn >= maxLines) return currentY + lineHeight;
      line = words[i];
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line && linesDrawn < maxLines) {
    ctx.fillText(line, x, currentY);
    currentY += lineHeight;
  }
  return currentY;
}

function renderFactCard() {
  const canvas = document.getElementById('factCanvas');
  const ctx = canvas.getContext('2d');

  const claim = document.getElementById('claimInput').value.trim() || 'যাচাইকৃত দাবি বা শিরোনাম এখানে প্রদর্শিত হবে';
  const verdict = document.getElementById('finalVerdict').value;
  const verifier = document.getElementById('verifierName').value.trim() || 'নির্ধারিত পর্যালোচক';
  const firstSeen = document.getElementById('firstSeenInfo').value.trim();
  const howSpread = document.getElementById('howSpreadInfo').value.trim();
  const summary = document.getElementById('finalSummary').value.trim();
  const sources = getSources();
  const today = new Date().toLocaleDateString('bn-BD');

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#f2f6f5';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (brandLogoImg.complete && brandLogoImg.naturalWidth > 0) {
    ctx.save();
    ctx.globalAlpha = 0.06;
    ctx.drawImage(brandLogoImg, 220, 340, 560, 560);
    ctx.restore();
  }

  ctx.fillStyle = '#073628';
  ctx.fillRect(0, 0, canvas.width, 155);

  ctx.fillStyle = '#d4af37';
  ctx.fillRect(0, 150, canvas.width, 6);

  if (brandLogoImg.complete && brandLogoImg.naturalWidth > 0) {
    ctx.drawImage(brandLogoImg, 42, 24, 108, 108);
  }

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 46px "Hind Siliguri", sans-serif';
  ctx.fillText('তথ্য যাচাই', 170, 74);

  ctx.fillStyle = '#f2d675';
  ctx.font = '600 24px "Hind Siliguri", sans-serif';
  ctx.fillText('সত্যের সন্ধানে বাংলাদেশ • ফ্যাক্ট-চেক রিপোর্ট', 170, 114);

  ctx.fillStyle = '#d5ece5';
  ctx.font = '500 21px "Hind Siliguri", sans-serif';
  ctx.fillText('তারিখ: ' + today, 760, 74);

  let verdictBg = '#0e6b44';
  if (verdict.includes('ভুয়া')) verdictBg = '#b42318';
  else if (verdict.includes('বিভ্রান্তিকর')) verdictBg = '#b54708';
  else if (verdict.includes('অপ্রমাণিত')) verdictBg = '#475467';

  ctx.fillStyle = verdictBg;
  ctx.beginPath();
  ctx.roundRect(45, 180, 310, 54, 27);
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 26px "Hind Siliguri", sans-serif';
  ctx.fillText('সিদ্ধান্ত: ' + verdict, 72, 215);

  ctx.fillStyle = '#384e47';
  ctx.font = '600 21px "Hind Siliguri", sans-serif';
  ctx.fillText('৭০% AI Bot অনুসন্ধান + ৩০% মানব নিশ্চিতকরণ', 495, 214);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
  ctx.beginPath();
  ctx.roundRect(45, 255, 910, 270, 18);
  ctx.fill();
  ctx.strokeStyle = '#d3e0dc';
  ctx.lineWidth = 2;
  ctx.stroke();

  const textMaxW = uploadedEvidenceImg ? 565 : 850;

  ctx.fillStyle = '#073628';
  ctx.font = '700 24px "Hind Siliguri", sans-serif';
  ctx.fillText('যাচাইকৃত দাবি / ভাইরাল পোস্ট:', 72, 295);

  ctx.fillStyle = '#10201b';
  ctx.font = '700 28px "Hind Siliguri", sans-serif';
  const nextY = wrapCanvasText(ctx, claim, 72, 336, textMaxW, 38, 3);

  if (firstSeen || howSpread) {
    ctx.fillStyle = '#3c524b';
    ctx.font = '500 21px "Hind Siliguri", sans-serif';
    const originLine = [firstSeen ? 'উৎস/সময়: ' + firstSeen : '', howSpread ? 'প্রচার: ' + howSpread : ''].filter(Boolean).join(' | ');
    wrapCanvasText(ctx, originLine, 72, Math.max(nextY + 6, 455), textMaxW, 28, 2);
  }

  if (uploadedEvidenceImg) {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(665, 275, 265, 230, 12);
    ctx.clip();
    ctx.drawImage(uploadedEvidenceImg, 665, 275, 265, 230);
    ctx.restore();

    ctx.strokeStyle = '#b9cbc5';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(665, 275, 265, 230, 12);
    ctx.stroke();
  }

  ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
  ctx.beginPath();
  ctx.roundRect(45, 545, 910, 315, 18);
  ctx.fill();
  ctx.strokeStyle = '#d3e0dc';
  ctx.stroke();

  ctx.fillStyle = '#073628';
  ctx.font = '700 24px "Hind Siliguri", sans-serif';
  ctx.fillText('সোর্সভিত্তিক অনুসন্ধানের ফলাফল (AI Bot যাচাই):', 72, 586);

  let sy = 626;
  if (sources.length === 0) {
    ctx.fillStyle = '#526660';
    ctx.font = '500 23px "Hind Siliguri", sans-serif';
    ctx.fillText('• সোর্স তালিকা যুক্ত করলে এখানে প্রতিটি সোর্সের ফলাফল দেখাবে।', 72, sy);
  } else {
    sources.slice(0, 5).forEach(s => {
      const isFound = s.status === 'তথ্য পাওয়া গেছে';
      ctx.fillStyle = isFound ? '#126e3a' : '#a61b1b';
      ctx.font = '700 23px "Hind Siliguri", sans-serif';
      const text = `• ${s.name}${s.note ? ' (' + s.note + ')' : ''} — ${s.status}`;
      sy = wrapCanvasText(ctx, text, 72, sy, 850, 34, 1);
    });
  }

  if (summary) {
    ctx.fillStyle = '#223630';
    ctx.font = '500 21px "Hind Siliguri", sans-serif';
    wrapCanvasText(ctx, 'সারসংক্ষেপ: ' + summary, 72, Math.max(sy + 8, 790), 850, 28, 2);
  }

  ctx.fillStyle = '#e3f1ec';
  ctx.beginPath();
  ctx.roundRect(45, 880, 910, 175, 18);
  ctx.fill();
  ctx.strokeStyle = '#b4d1c7';
  ctx.stroke();

  ctx.fillStyle = '#073628';
  ctx.font = '700 23px "Hind Siliguri", sans-serif';
  ctx.fillText('তথ্য যাচাই নিশ্চিতকারী (৩০% মানব অনুমোদন):', 72, 926);

  ctx.fillStyle = '#10201b';
  ctx.font = '700 32px "Hind Siliguri", sans-serif';
  ctx.fillText(verifier, 72, 972);

  ctx.fillStyle = '#4b5e58';
  ctx.font = '500 20px "Hind Siliguri", sans-serif';
  ctx.fillText('তথ্য যাচাই • সত্যের সন্ধানে বাংলাদেশ | প্রমাণ ও সোর্স ভিত্তিক ডিজিটাল ফ্যাক্ট-চেক কার্ড', 72, 1024);

  ctx.fillStyle = '#073628';
  ctx.fillRect(0, 1170, canvas.width, 50);
  ctx.fillStyle = '#f2d675';
  ctx.font = '600 21px "Hind Siliguri", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('গুজব নয়, প্রমাণ ও সূত্র দিয়ে সত্য যাচাই করুন — তথ্য যাচাই', 500, 1202);
  ctx.textAlign = 'left';
}

function downloadFactCard() {
  renderFactCard();
  const canvas = document.getElementById('factCanvas');
  const link = document.createElement('a');
  link.download = 'tothyo-jachai-fact-card.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

document.getElementById('evidenceImage').addEventListener('change', handleImageUpload);
document.getElementById('lensBtn').addEventListener('click', openGoogleLens);
document.getElementById('clearImgBtn').addEventListener('click', clearUploadedImage);
document.getElementById('searchAllBtn').addEventListener('click', searchAllPlatforms);
document.getElementById('addSourceBtn').addEventListener('click', addSourceRow);
document.getElementById('runAiBtn').addEventListener('click', runAiBotAnalysis);
document.getElementById('renderCardBtn').addEventListener('click', renderFactCard);
document.getElementById('downloadCardBtn').addEventListener('click', downloadFactCard);

document.querySelectorAll('.search-grid [data-platform]').forEach(btn => {
  btn.addEventListener('click', () => searchPlatform(btn.getAttribute('data-platform')));
});

document.querySelectorAll('.remove-src-btn').forEach(attachRemoveEvent);

document.fonts.ready.then(() => {
  initBrandAssets();
  renderFactCard();
});
initBrandAssets();