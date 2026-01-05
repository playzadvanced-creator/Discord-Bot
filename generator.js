function parseTitle(title) {
  const clean = title.replace(/🎧|🔥|😩/g, "").trim();

  const nameMatch = clean.match(/^(.*?)\s*\[/);
  const name = nameMatch ? nameMatch[1].trim() : clean;

  const styleMatch = clean.match(/\[(.*?)\]/);
  const style = styleMatch ? styleMatch[1].trim() : "SLOWED + REVERB";

  const commentWord = name.split(" ").slice(-1)[0].toUpperCase();

  return { name, style, commentWord };
}

module.exports = (title) => {
  const { name, style, commentWord } = parseTitle(title);

  const description = `
🎧 ${name} [${style}] 🔥😩
Perfect for phonk / funk / ${style.toLowerCase()} / bass-boosted / Avee Player Shorts.

💃🔥 🎧 ${name} [${style}] – Deep Funk x Phonk Bass Vibe! 🔥💃
Experience the ultimate slowed and stretched groove with ${name} [${style}], a heavy, hypnotic, and bass-boosted phonk + Brazilian funk edit designed for maximum immersion. This ${style.toLowerCase()} version turns every beat into a hypnotic pulse, every bass hit into a deep rumble, and every rhythm into a mesmerizing movement.

Crafted using Avee Player, this edit is perfect for ultra aesthetic visualizers, night drive edits, gym montages, and TikTok/Instagram viral Shorts. The sub-bass is deep yet controlled, the kicks hit smooth and wide, and the slowed tempo makes your edits feel cinematic and unforgettable.

🎧 HEADPHONES HIGHLY RECOMMENDED
🌌 ${style}. Deep bass. Endless vibe.

🔥 Perfect For:
• Ultra slowed aesthetic edits 🌑
• Night drive & city lights visuals 🚘
• Drift & car montage videos
• TikTok & Instagram Reels 🎬
• Gym focus & chill vibes 💪
• AMVs & cinematic montage clips 🎮
• Bass test & subwoofer flex 🔊

💀 This Track Features:
✔ Ultra slowed + reverb funk rhythm
✔ Deep phonk bass layers
✔ Smooth descendo and groove
✔ Clean bass boost (no distortion)
✔ Underground cinematic funk aesthetic
✔ Perfect Avee Player visual sync

If you enjoy slowed phonk, funk rebola, ultra reverb bass, and dark + chill aesthetic vibes, ${name} [${style}] is made for you.

⚡ ENGAGE & SUPPORT:
👍 Like if you felt the ultra slow bass
💬 Comment “${commentWord}” if the groove hit you
🔔 Subscribe for daily phonk & funk Shorts

🔥 DAILY CONTENT:
• Ultra Slowed Phonk & Funk
• Funk Descendo & Rebola Edits
• Viral Shorts Sounds
• Night Drive & Dark Aesthetic Music
• Bass-Boosted Gym & Car Audio
• Avee Player Visualizer Templates
• Smooth, cinematic low-end remasters

🎧 Production Details:
• Ultra slowed tempo mastering
• Deep sub-bass enhancement
• Smooth reverb tails
• Clean EQ & soft limiters
• Stereo width & depth boost
• Noise-free bass boost
• Perfectly synced Avee visualizer
• Optimized for YouTube Shorts & Reels

Feel every beat. Let the ${style} rhythm move your edits and visuals.

This is ${name} [${style}] — hypnotic, deep, and unforgettable.

⭐ Hashtags

#music #avee_player #phonk #phonkmusic #funk #bassboosted #${name.replace(/\s+/g,"").toLowerCase()} #${style.replace(/\s+/g,"").toLowerCase()} #slowedphonk #funkbrasil #descendo #nightdrive #ytshorts #viralshorts #trendingshorts #slowedreverb #velocityedit #undergroundphonk #bassdrop #phonkaesthetic #editmusic #phonk2025 #cinematicphonk

⭐ Tags

${name} ${style}, ${name.toLowerCase()} slowed, ultra slowed phonk, phonk music, Brazilian funk, funk rebola, bass boosted phonk, Avee Player visualizer, Avee templates, underground phonk, night drive phonk, drift edit song, gym phonk music, viral shorts audio, trending phonk 2025, cinematic phonk, smooth bass drop, slowed reverb phonk, aesthetic phonk, montage music, velocity edit audio, bass test music, chill phonk, rebola edit, slow funk remix, dark phonk vibes
`.trim();

  return { description, tags: [] };
};