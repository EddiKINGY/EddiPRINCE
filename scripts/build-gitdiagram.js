import fs from 'fs';
import sharp from 'sharp';

const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1200" width="1000" height="1200" style="background-color: #f1edfa; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
  <defs>
    <!-- Arrowhead markers -->
    <marker id="arrow-solid" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#1e293b" />
    </marker>
    <marker id="arrow-red" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#be123c" />
    </marker>
  </defs>

  <!-- BACKGROUND -->
  <rect width="1000" height="1200" fill="#f1edfa" />

  <!-- 1. SERVICES & PLATFORM CONTAINER -->
  <g id="services-platform">
    <rect x="8" y="8" width="510" height="305" rx="4" fill="#faf7f9" stroke="#fbcfe8" stroke-width="1.2" />
    <text x="263" y="28" text-anchor="middle" font-size="14" font-weight="500" fill="#334155">Services &amp; Platform</text>

    <!-- HTTP server [server.ts] -->
    <rect x="218" y="38" width="144" height="46" rx="3" fill="#ffe4e6" stroke="#f43f5e" stroke-width="1.2" />
    <text x="290" y="57" text-anchor="middle" font-size="13" font-weight="500" fill="#be123c">HTTP server</text>
    <text x="290" y="74" text-anchor="middle" font-size="12" font-family="'JetBrains Mono', monospace" fill="#be123c">[server.ts]</text>

    <!-- Line: HTTP server -> Authoritative API -->
    <path d="M 290 84 L 290 128" stroke="#1e293b" stroke-width="1.2" marker-end="url(#arrow-solid)" fill="none" />
    <rect x="238" y="99" width="104" height="17" fill="#faf7f9" />
    <text x="290" y="112" text-anchor="middle" font-size="11" fill="#475569">dispatches requests</text>

    <!-- Authoritative API -->
    <rect x="218" y="128" width="144" height="36" rx="3" fill="#ffe4e6" stroke="#f43f5e" stroke-width="1.2" />
    <text x="290" y="151" text-anchor="middle" font-size="13" font-weight="500" fill="#be123c">Authoritative API</text>

    <!-- Lines branching from Authoritative API -->
    <!-- Branch Left: Payment providers -->
    <path d="M 258 164 L 258 184 L 102 184 L 102 232" stroke="#1e293b" stroke-width="1.2" marker-end="url(#arrow-solid)" fill="none" />
    <rect x="52" y="202" width="100" height="17" fill="#faf7f9" />
    <text x="102" y="215" text-anchor="middle" font-size="11" fill="#475569">uses providers</text>
    <rect x="26" y="232" width="152" height="38" rx="3" fill="#ffe4e6" stroke="#f43f5e" stroke-width="1.2" />
    <text x="102" y="256" text-anchor="middle" font-size="13" font-weight="500" fill="#be123c">Payment providers</text>

    <!-- Branch Center: Identity adapter -->
    <path d="M 290 164 L 290 232" stroke="#1e293b" stroke-width="1.2" marker-end="url(#arrow-solid)" fill="none" />
    <rect x="245" y="202" width="90" height="17" fill="#faf7f9" />
    <text x="290" y="215" text-anchor="middle" font-size="11" fill="#475569">uses identity</text>
    <rect x="218" y="232" width="144" height="38" rx="3" fill="#ffe4e6" stroke="#f43f5e" stroke-width="1.2" />
    <text x="290" y="256" text-anchor="middle" font-size="13" font-weight="500" fill="#be123c">Identity adapter</text>

    <!-- Branch Right: Neon database -->
    <path d="M 322 164 L 322 184 L 458 184 L 458 230" stroke="#1e293b" stroke-width="1.2" marker-end="url(#arrow-solid)" fill="none" />
    <rect x="413" y="202" width="90" height="17" fill="#faf7f9" />
    <text x="458" y="215" text-anchor="middle" font-size="11" fill="#475569">accesses data</text>

    <!-- Cylinder Shape for Database -->
    <g transform="translate(404, 230)">
      <!-- Cylinder body -->
      <path d="M 0 10 L 0 44 A 54 9 0 0 0 108 44 L 108 10 A 54 9 0 0 1 0 10 Z" fill="#ffe4e6" stroke="#f43f5e" stroke-width="1.2" />
      <!-- Cylinder top ellipse -->
      <ellipse cx="54" cy="10" rx="54" ry="9" fill="#ffe4e6" stroke="#f43f5e" stroke-width="1.2" />
      <text x="54" y="31" text-anchor="middle" font-size="12" font-weight="500" fill="#be123c">Neon database</text>
      <text x="54" y="46" text-anchor="middle" font-size="11" font-family="'JetBrains Mono', monospace" fill="#be123c">[neonClient.ts]</text>
    </g>
  </g>

  <!-- 2. BUSINESS USER CIRCLE & DISPATCH LINES -->
  <g id="business-user">
    <!-- Circle -->
    <circle cx="616" cy="265" r="55" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.5" />
    <text x="616" y="270" text-anchor="middle" font-size="14" font-weight="500" fill="#1d4ed8">Business user</text>

    <!-- Path to Product Experience / App shell -->
    <path d="M 592 312 L 592 342 L 431 342 L 431 413" stroke="#1e293b" stroke-width="1.2" marker-end="url(#arrow-solid)" fill="none" />
    <rect x="480" y="334" width="45" height="16" fill="#f1edfa" />
    <text x="502" y="346" text-anchor="middle" font-size="12" fill="#334155">opens</text>

    <!-- Path to Authentication -->
    <path d="M 616 320 L 616 413" stroke="#1e293b" stroke-width="1.2" marker-end="url(#arrow-solid)" fill="none" />
    <rect x="588" y="358" width="56" height="16" fill="#f1edfa" />
    <text x="616" y="370" text-anchor="middle" font-size="12" fill="#334155">signs in</text>

    <!-- Path to Marketplace & Trade -->
    <path d="M 640 312 L 640 342 L 886 342 L 886 413" stroke="#1e293b" stroke-width="1.2" marker-end="url(#arrow-solid)" fill="none" />
    <rect x="735" y="334" width="124" height="16" fill="#f1edfa" />
    <text x="797" y="346" text-anchor="middle" font-size="12" fill="#334155">discovers products</text>
  </g>

  <!-- 3. PRODUCT EXPERIENCE CONTAINER -->
  <g id="product-experience">
    <rect x="232" y="380" width="516" height="315" rx="4" fill="#fbfbfe" stroke="#e2e8f0" stroke-width="1.2" />
    <text x="490" y="401" text-anchor="middle" font-size="14" font-weight="500" fill="#334155">Product Experience</text>

    <!-- Application shell [App.tsx] -->
    <rect x="326" y="413" width="178" height="46" rx="3" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.2" />
    <text x="415" y="432" text-anchor="middle" font-size="13" font-weight="500" fill="#1e40af">Application shell</text>
    <text x="415" y="449" text-anchor="middle" font-size="12" font-family="'JetBrains Mono', monospace" fill="#1e40af">[App.tsx]</text>

    <!-- Arrow from App shell down to Marketing website -->
    <path d="M 374 459 L 374 531" stroke="#1e293b" stroke-width="1.2" marker-end="url(#arrow-solid)" fill="none" />
    <rect x="345" y="492" width="58" height="16" fill="#fbfbfe" />
    <text x="374" y="504" text-anchor="middle" font-size="11" fill="#475569">renders</text>

    <!-- Marketing website [TatashiWebsite.tsx] -->
    <rect x="251" y="531" width="162" height="46" rx="3" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.2" />
    <text x="332" y="550" text-anchor="middle" font-size="13" font-weight="500" fill="#1e40af">Marketing website</text>
    <text x="332" y="567" text-anchor="middle" font-size="11" font-family="'JetBrains Mono', monospace" fill="#1e40af">[TatashiWebsite.tsx]</text>

    <!-- Dashed arrow from App shell into Business workspace -->
    <path d="M 452 459 L 452 485 L 533 485 L 533 531" stroke="#1e293b" stroke-width="1.2" stroke-dasharray="3,3" marker-end="url(#arrow-solid)" fill="none" />
    <rect x="514" y="498" width="38" height="16" fill="#fbfbfe" />
    <text x="533" y="510" text-anchor="middle" font-size="11" fill="#475569">enters</text>

    <!-- Authentication [authService.ts] -->
    <rect x="543" y="413" width="146" height="46" rx="3" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.2" />
    <text x="616" y="432" text-anchor="middle" font-size="13" font-weight="500" fill="#1e40af">Authentication</text>
    <text x="616" y="449" text-anchor="middle" font-size="11" font-family="'JetBrains Mono', monospace" fill="#1e40af">[authService.ts]</text>

    <!-- Arrow from Authentication into Business workspace -->
    <path d="M 616 459 L 616 485 L 576 485 L 576 531" stroke="#1e293b" stroke-width="1.2" marker-end="url(#arrow-solid)" fill="none" />

    <!-- Business workspace [BusinessView.tsx] -->
    <rect x="451" y="531" width="164" height="46" rx="3" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.2" />
    <text x="533" y="550" text-anchor="middle" font-size="13" font-weight="500" fill="#1e40af">Business workspace</text>
    <text x="533" y="567" text-anchor="middle" font-size="11" font-family="'JetBrains Mono', monospace" fill="#1e40af">[BusinessView.tsx]</text>

    <!-- Arrow from Business workspace to Business onboarding -->
    <path d="M 582 577 L 582 610 L 646 610 L 646 646" stroke="#1e293b" stroke-width="1.2" marker-end="url(#arrow-solid)" fill="none" />
    <rect x="616" y="616" width="60" height="16" fill="#fbfbfe" />
    <text x="646" y="628" text-anchor="middle" font-size="11" fill="#475569">starts with</text>

    <!-- Business onboarding -->
    <rect x="562" y="646" width="168" height="36" rx="3" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.2" />
    <text x="646" y="669" text-anchor="middle" font-size="13" font-weight="500" fill="#1e40af">Business onboarding</text>
  </g>

  <!-- 4. MARKETPLACE & TRADE CONTAINER -->
  <g id="marketplace-trade">
    <rect x="782" y="380" width="208" height="245" rx="4" fill="#f0fdf4" stroke="#bbf7d0" stroke-width="1.2" />
    <text x="886" y="401" text-anchor="middle" font-size="14" font-weight="500" fill="#166534">Marketplace &amp; Trade</text>

    <!-- Marketplace discovery -->
    <rect x="798" y="413" width="176" height="36" rx="3" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2" />
    <text x="886" y="436" text-anchor="middle" font-size="13" font-weight="500" fill="#15803d">Marketplace discovery</text>

    <!-- Dotted arrow to Cross-border trade -->
    <path d="M 886 449 L 886 495" stroke="#1e293b" stroke-width="1.2" stroke-dasharray="3,3" marker-end="url(#arrow-solid)" fill="none" />
    <rect x="844" y="464" width="84" height="16" fill="#f0fdf4" />
    <text x="886" y="476" text-anchor="middle" font-size="11" fill="#475569">initiates trade</text>

    <!-- Cross-border trade -->
    <rect x="810" y="495" width="152" height="36" rx="3" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2" />
    <text x="886" y="518" text-anchor="middle" font-size="13" font-weight="500" fill="#15803d">Cross-border trade</text>

    <!-- Arrow to Trade lifecycle service -->
    <path d="M 886 531 L 886 575" stroke="#1e293b" stroke-width="1.2" marker-end="url(#arrow-solid)" fill="none" />
    <rect x="826" y="546" width="120" height="16" fill="#f0fdf4" />
    <text x="886" y="558" text-anchor="middle" font-size="11" fill="#475569">completes inspection</text>

    <!-- Trade lifecycle service -->
    <rect x="800" y="575" width="172" height="36" rx="3" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2" />
    <text x="886" y="598" text-anchor="middle" font-size="13" font-weight="500" fill="#15803d">Trade lifecycle service</text>
  </g>

  <!-- 5. BUSINESS OPERATIONS CONTAINER & DISPATCH LINES -->
  <g id="business-operations">
    <!-- Lines from Business workspace down to operations -->
    <!-- 1. manages stock -> Inventory & restocking -->
    <path d="M 484 577 L 484 716 L 222 716 L 222 822" stroke="#1e293b" stroke-width="1.2" marker-end="url(#arrow-solid)" fill="none" />
    <rect x="175" y="744" width="94" height="16" fill="#f1edfa" />
    <text x="222" y="756" text-anchor="middle" font-size="12" fill="#334155">manages stock</text>

    <!-- 2. records sales -> POS & credit ledger -->
    <path d="M 515 577 L 515 726 L 426 726 L 426 822" stroke="#1e293b" stroke-width="1.2" marker-end="url(#arrow-solid)" fill="none" />
    <rect x="384" y="744" width="84" height="16" fill="#f1edfa" />
    <text x="426" y="756" text-anchor="middle" font-size="12" fill="#334155">records sales</text>

    <!-- 3. asks -> AI copilot -->
    <path d="M 552 577 L 552 726 L 616 726 L 616 825" stroke="#1e293b" stroke-width="1.2" marker-end="url(#arrow-solid)" fill="none" />
    <rect x="600" y="744" width="32" height="16" fill="#f1edfa" />
    <text x="616" y="756" text-anchor="middle" font-size="12" fill="#334155">asks</text>

    <!-- 4. personalizes -> Adaptive experience -->
    <path d="M 582 577 L 582 716 L 808 716 L 808 822" stroke="#1e293b" stroke-width="1.2" marker-end="url(#arrow-solid)" fill="none" />
    <rect x="768" y="744" width="80" height="16" fill="#f1edfa" />
    <text x="808" y="756" text-anchor="middle" font-size="12" fill="#334155">personalizes</text>

    <!-- Outer Box -->
    <rect x="116" y="790" width="792" height="186" rx="4" fill="#fafaf9" stroke="#fef08a" stroke-width="1.2" />
    <text x="512" y="809" text-anchor="middle" font-size="14" font-weight="500" fill="#44403c">Business Operations</text>

    <!-- Inventory & restocking -->
    <rect x="136" y="822" width="172" height="38" rx="3" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.2" />
    <text x="222" y="846" text-anchor="middle" font-size="13" font-weight="500" fill="#92400e">Inventory &amp; restocking</text>

    <!-- POS & credit ledger [ledgerService.ts] -->
    <rect x="347" y="822" width="158" height="48" rx="3" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.2" />
    <text x="426" y="841" text-anchor="middle" font-size="13" font-weight="500" fill="#92400e">POS &amp; credit ledger</text>
    <text x="426" y="858" text-anchor="middle" font-size="11" font-family="'JetBrains Mono', monospace" fill="#92400e">[ledgerService.ts]</text>

    <!-- AI copilot -->
    <rect x="544" y="825" width="144" height="38" rx="3" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.2" />
    <text x="616" y="849" text-anchor="middle" font-size="13" font-weight="500" fill="#92400e">AI copilot</text>

    <!-- Dotted Line: AI copilot -> Knowledge retrieval -->
    <path d="M 616 863 L 616 915" stroke="#1e293b" stroke-width="1.2" stroke-dasharray="3,3" marker-end="url(#arrow-solid)" fill="none" />
    <rect x="562" y="881" width="108" height="16" fill="#fafaf9" />
    <text x="616" y="893" text-anchor="middle" font-size="11" fill="#475569">grounds answers</text>

    <!-- Knowledge retrieval [ragService.ts] -->
    <rect x="537" y="915" width="158" height="46" rx="3" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.2" />
    <text x="616" y="934" text-anchor="middle" font-size="13" font-weight="500" fill="#92400e">Knowledge retrieval</text>
    <text x="616" y="951" text-anchor="middle" font-size="11" font-family="'JetBrains Mono', monospace" fill="#92400e">[ragService.ts]</text>

    <!-- Adaptive experience -->
    <rect x="726" y="822" width="164" height="38" rx="3" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.2" />
    <text x="808" y="846" text-anchor="middle" font-size="13" font-weight="500" fill="#92400e">Adaptive experience</text>
  </g>

  <!-- FOOTER -->
  <text x="990" y="1190" text-anchor="end" font-size="12" font-family="'JetBrains Mono', monospace" fill="#a78bfa">gitdiagram.com/eddikingy/tatashimarket-</text>
</svg>`;

// Ensure output dirs exist
fs.mkdirSync('public/assets', { recursive: true });

// Write SVG
fs.writeFileSync('public/assets/tatashi-gitdiagram.svg', svgContent, 'utf-8');

// Render high-res PNG (2x width for super crisp retina display)
sharp(Buffer.from(svgContent))
  .resize(2000, 2400)
  .png({ quality: 100 })
  .toFile('public/assets/tatashi-gitdiagram.png')
  .then(() => {
    console.log('Successfully generated public/assets/tatashi-gitdiagram.png');
    // Also save public/diagram.png to support direct root references
    return sharp(Buffer.from(svgContent))
      .resize(2000, 2400)
      .png({ quality: 100 })
      .toFile('public/diagram.png');
  })
  .then(() => {
    console.log('Successfully generated public/diagram.png');
    return sharp(Buffer.from(svgContent))
      .resize(2000, 2400)
      .webp({ quality: 95 })
      .toFile('public/assets/tatashi-gitdiagram.webp');
  })
  .then(() => {
    console.log('Successfully generated public/assets/tatashi-gitdiagram.webp');
  })
  .catch(err => {
    console.error('Error generating images:', err);
    process.exit(1);
  });
