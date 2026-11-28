export async function onRequestGet() {
  const channelId = "UCzipdI0JgNUSYjjRf5TuwfQ";
  const feedUrl = "https://www.youtube.com/feeds/videos.xml?channel_id=" + channelId;
  try {
    const response = await fetch(feedUrl, {
      headers: { "User-Agent": "NovaKidzLatestVideo/1.0", "Accept": "application/atom+xml, application/xml, text/xml" }
    });
    if (!response.ok) {
      return Response.json({ error: "YouTube feed unavailable" }, { status: 502, headers: { "Cache-Control": "no-store" } });
    }
    const xml = await response.text();
    const entry = xml.match(/<entry>([\\s\\S]*?)<\\/entry>/i);
    if (!entry) {
      return Response.json({ error: "No public uploads found" }, { status: 404, headers: { "Cache-Control": "no-store" } });
    }
    const block = entry[1];
    const readTag = (tag) => {
      const match = block.match(new RegExp("<" + tag + ">([\\\\s\\\\S]*?)<\\/" + tag + ">", "i"));
      return match ? match[1].replace(/<!\\[CDATA\\[|\\]\\]>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").trim() : "";
    };
    const videoId = readTag("yt:videoId");
    const title = readTag("title");
    const published = readTag("published");
    if (!videoId || !title) {
      return Response.json({ error: "Latest upload data is incomplete" }, { status: 502, headers: { "Cache-Control": "no-store" } });
    }
    return Response.json({
      videoId,
      title,
      published,
      thumbnail: "https://i.ytimg.com/vi/" + encodeURIComponent(videoId) + "/hqdefault.jpg",
      url: "https://www.youtube.com/watch?v=" + encodeURIComponent(videoId)
    }, {
      headers: {
        "Cache-Control": "public, max-age=300, s-maxage=300, stale-while-revalidate=600",
        "X-Content-Type-Options": "nosniff"
      }
    });
  } catch (error) {
    return Response.json({ error: "Could not load latest video" }, { status: 502, headers: { "Cache-Control": "no-store" } });
  }
}
