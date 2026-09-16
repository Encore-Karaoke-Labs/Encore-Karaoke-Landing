const fs = require("fs");
const path = require("path");

const distDir = path.join(__dirname, "dist");
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

// Copy static assets
function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

copyDir(path.join(__dirname, "assets"), path.join(distDir, "assets"));
if (fs.existsSync("style.css"))
  fs.copyFileSync("style.css", path.join(distDir, "style.css"));
if (fs.existsSync("script.js"))
  fs.copyFileSync("script.js", path.join(distDir, "script.js"));

const pages = [
  {
    filename: "index.html",
    contentFile: "content/index.html",
    data: {
      LANG: "en",
      TITLE: "Encore Karaoke - Be The Star",
      DESCRIPTION:
        "Be The Star with Encore Karaoke. The ultimate open-source Filipino karaoke app.",
      KEYWORDS:
        "videoke, karaoke, karaoke player, midi, midi karaoke player, open source",
      ROBOTS: "index, follow",
      CANONICAL: "https://encorekaraoke.org/",
      NAV_HOME_URL: "/",
      NAV_STUDIO: "MIDI Studio",
      NAV_ACTION_URL: "#features",
      NAV_ACTION_LABEL: "Features",
      NAV_DOWNLOAD: "Download",
      FOOTER_TAGLINE:
        "Making everyone feel like a star with our open-source karaoke software.",
      FOOTER_RESOURCES_TITLE: "Resources",
      FOOTER_FEATURES_URL: "#features",
      FOOTER_FEATURES_LABEL: "Features",
      FOOTER_REQUEST_LABEL: "Request a Song",
      FOOTER_CONNECT_TITLE: "Connect",
      FOOTER_COMPANY_LABEL: "Company",
      FOOTER_SUPPORT_LABEL: "Support",
      FOOTER_MADE_WITH: "Made by two people that bond over karaoke.",
    },
  },
  {
    filename: "jp.html",
    contentFile: "content/jp.html",
    data: {
      LANG: "ja",
      TITLE: "Encore Karaoke - スターになろう",
      DESCRIPTION: "Encore Karaokeでスターになろう。",
      KEYWORDS:
        "videoke, karaoke, カラオケ, カラオケプレーヤー, カラオケソフト",
      ROBOTS: "index, follow",
      CANONICAL: "https://encorekaraoke.org/jp.html",
      NAV_HOME_URL: "/jp.html",
      NAV_STUDIO: "MIDIスタジオ",
      NAV_ACTION_URL: "#features",
      NAV_ACTION_LABEL: "機能",
      NAV_DOWNLOAD: "ダウンロード",
      FOOTER_TAGLINE:
        "オープンソースのカラオケソフトで、すべての人にスターの気分を。",
      FOOTER_RESOURCES_TITLE: "リソース",
      FOOTER_FEATURES_URL: "#features",
      FOOTER_FEATURES_LABEL: "機能",
      FOOTER_REQUEST_LABEL: "楽曲リクエスト",
      FOOTER_CONNECT_TITLE: "リンク",
      FOOTER_COMPANY_LABEL: "運営会社",
      FOOTER_SUPPORT_LABEL: "サポート",
      FOOTER_MADE_WITH:
        "カラオケで絆を深めた2人によって制作。ホシさんに、私が彼女を好きだって言わないでね、ありがとう",
    },
  },
  {
    filename: "kr.html",
    contentFile: "content/kr.html",
    data: {
      LANG: "ko",
      TITLE: "Encore Karaoke - 스타가 되어보세요",
      DESCRIPTION: "Encore Karaoke와 함께 스타가 되어보세요.",
      KEYWORDS:
        "videoke, karaoke, karaoke player, karaoke software, 비디오케, 가라오케, 노래방, 노래방 플레이어, 노래방 프로그램",
      ROBOTS: "index, follow",
      CANONICAL: "https://encorekaraoke.org/kr.html",
      NAV_HOME_URL: "/kr.html",
      NAV_STUDIO: "MIDI 스튜디오",
      NAV_ACTION_URL: "#features",
      NAV_ACTION_LABEL: "기능",
      NAV_DOWNLOAD: "다운로드",
      FOOTER_TAGLINE:
        "오픈소스 노래방 소프트웨어로 모두가 스타가 된 것처럼 느낄 수 있도록.",
      FOOTER_RESOURCES_TITLE: "리소스",
      FOOTER_FEATURES_URL: "#features",
      FOOTER_FEATURES_LABEL: "기능",
      FOOTER_REQUEST_LABEL: "곡 신청",
      FOOTER_CONNECT_TITLE: "관련 링크",
      FOOTER_COMPANY_LABEL: "회사 소개",
      FOOTER_SUPPORT_LABEL: "고객 지원",
      FOOTER_MADE_WITH: "노래방으로 하나 된 두 사람이 함께 만들었습니다.",
    },
  },
  {
    filename: "404.html",
    contentFile: "content/404.html",
    data: {
      LANG: "en",
      TITLE: "Page Not Found - Encore Karaoke",
      DESCRIPTION:
        "Sorry, the star you're looking for has burned out or moved to a different galaxy.",
      KEYWORDS: "videoke, karaoke, karaoke player, karaoke software",
      ROBOTS: "noindex, nofollow",
      CANONICAL: "https://encorekaraoke.org/404.html",
      NAV_HOME_URL: "/",
      NAV_STUDIO: "MIDI Studio",
      NAV_ACTION_URL: "/request",
      NAV_ACTION_LABEL: "Request Song",
      NAV_DOWNLOAD: "Download",
      FOOTER_TAGLINE:
        "Making everyone feel like a star with our open-source karaoke software.",
      FOOTER_RESOURCES_TITLE: "Resources",
      FOOTER_FEATURES_URL: "/#features",
      FOOTER_FEATURES_LABEL: "Features",
      FOOTER_REQUEST_LABEL: "Request a Song",
      FOOTER_CONNECT_TITLE: "Connect",
      FOOTER_COMPANY_LABEL: "Company",
      FOOTER_SUPPORT_LABEL: "Support",
      FOOTER_MADE_WITH: "Made by two people that bond over karaoke.",
    },
  },
];

function build() {
  const layout = fs.readFileSync("layout.html", "utf8");

  if (fs.existsSync("style.css"))
    fs.copyFileSync("style.css", path.join(distDir, "style.css"));
  if (fs.existsSync("script.js"))
    fs.copyFileSync("script.js", path.join(distDir, "script.js"));
  copyDir(path.join(__dirname, "assets"), path.join(distDir, "assets"));

  for (const page of pages) {
    let content = "";
    if (fs.existsSync(page.contentFile)) {
      content = fs.readFileSync(page.contentFile, "utf8");
    }

    let html = layout.replace("{{CONTENT}}", content);
    for (const [key, value] of Object.entries(page.data)) {
      html = html.split(`{{${key}}}`).join(value);
    }

    fs.writeFileSync(path.join(distDir, page.filename), html, "utf8");
  }
  console.log(`[${new Date().toLocaleTimeString()}] Rebuild complete.`);
}

if (require.main === module) {
  build();
}

module.exports = build;
