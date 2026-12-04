const fs = require('fs');
const { execSync } = require('child_process');
const path = require('path');

const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>App Store Review Compliance Response - Miras: İz Sürenler (ID: 6826925046)</title>
<style>
  @page { size: A4; margin: 18mm 18mm 18mm 18mm; }
  body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    color: #1e293b;
    line-height: 1.55;
    font-size: 10.5pt;
    margin: 0;
    padding: 0;
  }
  .header {
    border-bottom: 2px solid #0f172a;
    padding-bottom: 12px;
    margin-bottom: 18px;
  }
  .header h1 {
    font-size: 16pt;
    color: #0f172a;
    margin: 0 0 6px 0;
  }
  .meta {
    font-size: 9.5pt;
    color: #475569;
  }
  .question-block {
    margin-bottom: 16px;
    page-break-inside: avoid;
  }
  .question-title {
    font-weight: 700;
    color: #0f172a;
    background: #f1f5f9;
    padding: 7px 10px;
    border-left: 4px solid #2563eb;
    margin-bottom: 8px;
    font-size: 10.5pt;
  }
  p {
    margin: 0 0 8px 0;
  }
  ul {
    margin: 4px 0 8px 0;
    padding-left: 20px;
  }
  li {
    margin-bottom: 5px;
  }
  .footer {
    margin-top: 24px;
    border-top: 1px solid #cbd5e1;
    padding-top: 10px;
    font-size: 9.5pt;
    color: #475569;
  }
</style>
</head>
<body>
  <div class="header">
    <h1>App Store Review Compliance Response (Guidelines 4.3 &amp; 4.2.6)</h1>
    <div class="meta">
      <strong>App Name:</strong> Miras: İz Sürenler &nbsp;|&nbsp;
      <strong>App ID:</strong> 6826925046 &nbsp;|&nbsp;
      <strong>Bundle ID:</strong> com.miras.izsurenler &nbsp;|&nbsp;
      <strong>Version:</strong> 1.0.0 (Build 2)<br>
      <strong>Developer Account:</strong> Taha FIRAT (Team ID: U3YT2CXH58) &nbsp;|&nbsp;
      <strong>Date:</strong> October 26, 2026
    </div>
  </div>

  <p>Dear App Store Review Compliance Team,</p>
  <p>Thank you for reviewing <strong>Miras: İz Sürenler</strong>. In accordance with your instructions, we are not submitting a new binary and have provided comprehensive, transparent answers to all 9 questions below to demonstrate full compliance with Guidelines 4.3(a), 4.3(b), and 4.2.6.</p>

  <div class="question-block">
    <div class="question-title">1. Describe in detail what this app does and the primary problem it solves for users. Do not use the App Store marketing description as your response.</div>
    <p><strong>Miras: İz Sürenler</strong> is a native interactive branching-narrative historical adventure and 3D virtual artifact museum engineered specifically for children aged 7 to 12. The primary pedagogical problem it solves is passive screen consumption and rote memorization in elementary/middle-school history education. Instead of reading static text or watching passive videos, children actively step into the shoes of historical scientists, explorers, and architects through five custom-engineered modules:</p>
    <ul>
      <li><strong>Interactive Branching Story Engine ("Sen Olsan Ne Yapardın?"):</strong> Features 25 historical pioneers across 4 character classes and 56 multi-scene chapters (over 450 individual illustrated scenes and 35,000+ words of custom-written child-friendly literature). Each scene presents sensory narration, a character dialogue box, and an expandable historical fact card ("Bunu Biliyor muydun?").</li>
      <li><strong>Dual-Stage Moral &amp; Analytical Decision System:</strong> Every chapter contains 2 interactive dilemmas (112 total choices: an exploratory midpoint choice and a climactic "Kader Anı" ethical/scientific decision). When a child chooses an option, the engine evaluates the decision across 4 core character virtues (<em>Adalet / Justice, Cesaret / Courage, Bilgelik / Wisdom, İyilik / Benevolence</em>), persists progress via Zustand + AsyncStorage, and reveals a comprehensive <em>"Tarihte Gerçekten Ne Oldu?" (What Actually Happened in History?)</em> comparison panel.</li>
      <li><strong>Synchronized Offline Turkish Text-to-Speech (TTS) Engine:</strong> Every scene includes an integrated native voice reader powered by <code>expo-speech</code> with automatic lifecycle cleanup hooks on scene transitions.</li>
      <li><strong>Interactive 3D Virtual Artifact Museum &amp; Zoomable Hotspot Inspector:</strong> Completing each of the 56 chapters unlocks a unique historical invention or artifact (e.g., Al-Jazari's Elephant Water Clock, Ibn al-Haytham's Camera Obscura, Piri Reis's World Map, Mimar Sinan's Acoustic Dome Jars). In the Virtual Museum tab, children can inspect all 56 artifacts and tap on 168 interactive coordinate hotspots (3 per artifact) that dynamically zoom and pan the viewport using <code>react-native-reanimated</code> to explain the mechanical engineering behind each part.</li>
      <li><strong>Interactive Historical Atlas, Timeline &amp; Royal Crest Builder:</strong> Children explore where and when each pioneer lived (622 CE to 1877 CE) on a regional map and customize their personal Royal Crest (Kraliyet Arması) using 6 custom 3D achievement badges unlocked by virtue milestones.</li>
    </ul>
  </div>

  <div class="question-block">
    <div class="question-title">2. Who is the intended user of this app? Provide a detailed description of the specific target audience.</div>
    <ul>
      <li><strong>Primary Audience:</strong> Turkish-speaking children aged 7 to 12 (2nd through 6th grade elementary and middle-school students) developing reading comprehension, scientific curiosity, historical awareness, and ethical decision-making skills.</li>
      <li><strong>Secondary Audience:</strong> Parents and elementary school teachers seeking a 100% ad-free, offline-capable, zero-tracking educational app for iPhone and iPad suitable for independent reading, family bedtime reading, or classroom social studies discussions.</li>
    </ul>
  </div>

  <div class="question-block">
    <div class="question-title">3. What need or gap in the market does this app address that existing apps do not currently address, or address less effectively? Provide a detailed, substantive explanation.</div>
    <p>In the Turkish App Store market for ages 7–12, existing educational apps fall into two limited categories: (a) generic multiple-choice quiz apps with timers and ads offering zero narrative depth, or (b) static PDF/video apps that treat the child as a passive viewer and rarely cover scientists and polymaths of the Eastern and Islamic Golden Age (such as Al-Jazari's cybernetics, Ibn al-Haytham's optics, Maryam al-Asturlabi's astronomy, or Fatima al-Fihri's founding of the University of al-Qarawiyyin).</p>
    <p><strong>Miras: İz Sürenler</strong> fills this market gap by combining: (1) active agency via 112 branching ethical and scientific dilemmas without punitive "game over" screens, comparing the child's reasoning with real historical outcomes; (2) culturally sensitive dual visual modes (<code>CHARACTER_PORTRAIT</code> 3D portraits for scientists/rulers and <code>POV_SILHOUETTE</code> first-person point-of-view scenes for early companions); (3) hands-on mechanical discovery via a 168-hotspot zoomable Artifact Museum; and (4) a one-time paid, 100% offline, zero-data-collection child-safe architecture.</p>
  </div>

  <div class="question-block">
    <div class="question-title">4. What beta testing did you conduct before submitting the app for review? Provide examples of user feedback provided in beta that was applied to the production build.</div>
    <p>We conducted iterative internal QA and TestFlight beta testing (under our <em>"Internal QA &amp; Educators"</em> TestFlight group as well as direct iPhone/iPad pre-release builds). Concrete examples of beta tester feedback applied directly to Production Build 2 (<code>1.0.0 (2)</code>) include:</p>
    <ul>
      <li><strong>Feedback #1 (iPad Split-Screen Layout Jumping):</strong> Beta testers on iPad reported that expanding the <em>"Bunu Biliyor muydun?"</em> accordion inside the story reader caused the left-hand illustration to shift vertically. We refactored <code>app/story/[id].tsx</code> to pin the tablet left-column illustration container to a fixed 520px height and isolated vertical scrolling inside the right-hand 560px reading card.</li>
      <li><strong>Feedback #2 (Premature Reward Chest Modal Covering the Historical Outcome):</strong> Testers noted that after making the final chapter choice ("Kader Anı"), the 3D Reward Chest modal popped up immediately and blocked the <em>"Tarihte Gerçekten Ne Oldu?"</em> explanation card. We removed the auto-popup and added a manual completion button at the bottom of the outcome panel.</li>
      <li><strong>Feedback #3 (TTS Audio Bleeding Across Screens):</strong> Testers observed that navigating back while Turkish TTS narration (<code>expo-speech</code>) was playing caused audio to continue in the background. We implemented automatic <code>Speech.stop()</code> cleanup hooks on scene changes, chapter switches, and component unmount events.</li>
      <li><strong>Feedback #4 (Scene Auto-Bookmarking &amp; Progress Bar Navigation):</strong> Parents requested mid-chapter resume support because chapters are 8–10 scenes long. We engineered automatic scene bookmarking (<code>savedSceneProgress</code> in <code>useMirasStore.ts</code>) and made the 9-segment top progress bar interactive.</li>
      <li><strong>Feedback #5 (Safe-Area Bottom Dock &amp; 3D Royal Crest Badges):</strong> Testers felt the bottom tab bar was too close to the iOS Home Indicator and the profile icons looked flat. In Build 2, we built a floating glassmorphic pill navigation bar using dynamic <code>useSafeAreaInsets()</code> and replaced flat profile icons with 6 custom-rendered 3D Royal Crest badges in <code>app/(tabs)/profile.tsx</code>.</li>
    </ul>
  </div>

  <div class="question-block">
    <div class="question-title">5. Is this app intended to function as a standalone product, or is it part of a suite of related apps published under your developer account?</div>
    <p><strong>Miras: İz Sürenler</strong> is a 100% standalone product. For full transparency regarding all other apps registered under developer account <strong>Taha FIRAT (U3YT2CXH58)</strong>, every app serves an entirely distinct demographic and industry vertical:</p>
    <ul>
      <li><strong>Miras: İz Sürenler (<code>com.miras.izsurenler</code> - THIS APP):</strong> Children's (ages 7–12) interactive branching-narrative historical adventure &amp; 3D artifact museum built natively with React Native &amp; Expo SDK 52.</li>
      <li><strong>LockIn (<code>com.cozystudy.sanctuary</code>):</strong> Productivity Pomodoro focus timer and study tracker for students and remote workers.</li>
      <li><strong>Ne Pişirsem: Tarif &amp; Kiler (<code>com.nepisirsem.hanimeli</code>):</strong> Household culinary recipe assistant, pantry matcher, and daily meal planner for home cooks.</li>
      <li><strong>HMGS Tuzak Avcısı (<code>com.hmgs.tuzakavcisi</code>):</strong> Professional legal bar exam preparation utility for adult law school graduates preparing for the Turkish Legal Professions Entrance Exam (HMGS).</li>
      <li><strong>Hıfz (<code>com.tahafirat.hifz</code>), Huşu (<code>com.tahafirat.husu</code>), &amp; Namaz Vakitleri (<code>com.birfani.namazvakitleri.pro</code>):</strong> Adult liturgical utilities for Arabic verse repetition and prayer time calculation (currently inactive).</li>
    </ul>
    <p>None of these applications overlap with <strong>Miras: İz Sürenler</strong> in target age group (children 7–12 vs. adults), subject matter, or functionality.</p>
  </div>

  <div class="question-block">
    <div class="question-title">6. Could the functionality of this app be fully delivered as an in-app purchase, feature expansion, or content addition within any other app on your developer account?</div>
    <p>No. Consolidating a 4+ children's historical adventure storybook and 3D artifact museum into an adult legal bar exam utility (<code>HMGS Tuzak Avcısı</code>), a kitchen cooking app (<code>Ne Pişirsem</code>), or a Pomodoro timer (<code>LockIn</code>) would make zero pedagogical or product sense and would compromise the strict offline, child-safe sandbox isolation designed specifically for 7–12 year olds.</p>
  </div>

  <div class="question-block">
    <div class="question-title">7. Does this app's binary share any significant code, frameworks, or assets with any other app on your developer account, beyond standard third-party frameworks?</div>
    <p>No. <strong>Miras: İz Sürenler</strong> shares ZERO application code, UI components, state stores, data files, or visual assets with any other app on our developer account. While earlier adult utilities on our account (such as <code>LockIn</code> and <code>HMGS Tuzak Avcısı</code>) were built as web wrappers using Vite and Capacitor, <strong>Miras: İz Sürenler</strong> is a ground-up native React Native (0.76.9) and Expo SDK 52 binary using Expo Router, React Native Reanimated 3, NativeWind, and Zustand. All 125 3D scene/artifact illustrations, 6 3D Royal Crest badges, 25 pioneer biographies, 56 chapters (450+ scenes), and 168 museum hotspot coordinates were created exclusively for this app.</p>
  </div>

  <div class="question-block">
    <div class="question-title">8. Does this app share any codebase, SDK, or content library with any third-party app, beyond standard third-party frameworks?</div>
    <p>No. Beyond standard open-source React Native and Expo libraries (<code>expo-router</code>, <code>expo-speech</code>, <code>expo-haptics</code>, <code>react-native-reanimated</code>, <code>react-native-svg</code>, <code>zustand</code>), this app shares no codebase, proprietary SDK, or content library with any third-party app. All narrative scripts, historical notes, moral decision trees, and 125 3D illustrations are 100% original and proprietary.</p>
  </div>

  <div class="question-block">
    <div class="question-title">9. Was this app created for a client, partner, or other third party who provided the app's content, concept, or branding? (Guideline 4.2.6)</div>
    <p>No. In full compliance with Guideline 4.2.6, <strong>Miras: İz Sürenler</strong> was NOT created for any client, partner, or third party, and was NOT built using any commercialized template or app generation service. It was conceived, written, illustrated, engineered, and submitted 100% in-house by the account holder, <strong>Taha Fırat</strong>, as an original first-party educational product.</p>
  </div>

  <div class="footer">
    Submitted by: <strong>Taha Fırat</strong> (Account Holder, Team ID: U3YT2CXH58) — tafifirat@gmail.com
  </div>
</body>
</html>`;

const htmlPath = 'c:/Users/Taha/Desktop/proce/review_response.html';
const pdfPath1 = 'c:/Users/Taha/Desktop/proce/Miras_App_Review_Response.pdf';
const pdfPath2 = 'c:/Users/Taha/Desktop/Miras_App_Review_Response.pdf';

fs.writeFileSync(htmlPath, htmlContent, 'utf8');

const edgePaths = [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'
];
const edgeExe = edgePaths.find(p => fs.existsSync(p));

execSync(`"${edgeExe}" --headless --disable-gpu --no-pdf-header-footer --print-to-pdf="${pdfPath1}" "file:///${htmlPath.replace(/\\/g, '/')}"`);
fs.copyFileSync(pdfPath1, pdfPath2);
console.log('Generated PDF successfully:', fs.statSync(pdfPath1).size, 'bytes');
