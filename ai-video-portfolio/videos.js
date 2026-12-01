/* The list of videos. Both the home page player and the full portfolio page read this one list.
   The order here is the play order on the home page and the order of the grid on the portfolio page.

   TO ADD A VIDEO: copy one block below, paste it where you want it in the list, and change:
     clip   path to the video in assets/clips/
     thumb  path to the thumbnail in assets/thumbs/
     title  the title shown on the player and in the list
     kind   the label shown next to "AI video"
     cat    ugc, product or podcast (the filter buttons use this)
     ar     vertical or wide
     pos    (optional) which part of the thumbnail to keep when it is cropped, for example 'center 10%'
     desc   one sentence about the video
     q      extra words people might search for
*/
window.VIDEOS = [
  {
    clip: 'assets/clips/nadare-switch-brand-ad.mp4',
    thumb: 'assets/thumbs/17.jpg',
    title: 'Nadaré Switch: Brand Ad',
    kind: 'Product & ads',
    cat: 'product',
    ar: 'vertical',
    pos: 'center 12%',
    alt: 'Close-up of an ear with a stack of earrings and the heading Build your stack',
    desc: 'A 25-second brand ad for Nadaré\'s Switch earrings, showing how to build a stack, with product photos, feature callouts and music.',
    q: 'nadare nadaré switch earrings jewelry stack build brand ad waterproof customizable motion graphics vertical ads advert'
  },
  {
    clip: 'assets/clips/felix-runner-product-promo.mp4',
    thumb: 'assets/thumbs/16.jpg',
    title: 'Felix Runner: Product Promo',
    kind: 'Product & ads',
    cat: 'product',
    ar: 'vertical',
    pos: 'center 10%',
    alt: 'Phone showing the Felix Runner shoe page under the heading Shop the Felix Runner',
    desc: 'A 15-second product promo for the Felix Runner running shoe, with a race-day countdown, motion graphics and music.',
    q: 'felix runner shoe sneaker running race day motion graphics promo music vertical ads advert'
  },
  {
    clip: 'assets/clips/ai-quirk-vintage-bag-ad.mp4',
    thumb: 'assets/thumbs/13.jpg',
    title: 'Quirk: Vintage Bag Ad',
    kind: 'Product & ads',
    cat: 'product',
    ar: 'vertical',
    alt: 'Woman winking over her shoulder while carrying a vintage striped handbag, with the caption Wear the story',
    desc: 'An AI-generated ad for a vintage handbag, edited with captions and sound, from the boutique display to a street scene in warm golden light.',
    q: 'quirk vintage bag handbag striped boutique los angeles fashion vertical ads advert'
  },
  {
    clip: 'assets/clips/ai-kimberfire-diamond-ring-ad.mp4',
    thumb: 'assets/thumbs/14.jpg',
    title: 'Kimberfire: Diamond Ring Ad',
    kind: 'Product & ads',
    cat: 'product',
    ar: 'vertical',
    alt: 'Diamond solitaire ring on dark velvet, with the caption cut for forever',
    desc: 'An AI-generated jewelry ad, edited with captions and sound, that shows a diamond ring up close and on a hand.',
    q: 'kimberfire diamond ring jewelry jeweler engagement vertical ads advert'
  },
  {
    clip: 'assets/clips/ai-la-fashion-boutique-ad.mp4',
    thumb: 'assets/thumbs/15.jpg',
    title: 'LA: Fashion Boutique Ad',
    kind: 'Product & ads',
    cat: 'product',
    ar: 'vertical',
    alt: 'Three women in evening dresses standing in the doorway of a boutique',
    desc: 'An AI-generated fashion ad set in Los Angeles, with evening dresses, palm trees and a boutique doorway.',
    q: 'la los angeles fashion boutique red dress evening wear palm trees vertical ads advert'
  },
  {
    clip: 'assets/clips/ai-ugc-video.mp4',
    thumb: 'assets/thumbs/07.jpg',
    title: 'AI UGC Video',
    kind: 'UGC',
    cat: 'ugc',
    ar: 'vertical',
    alt: 'Woman in a white blazer smiling at a laptop in front of an orange panel, with the caption Your happiest',
    desc: 'AI-generated UGC-style video content, with on-screen captions, made for brand ads and social.',
    q: 'ai ugc creator captions brand ads social vertical'
  },
  {
    clip: 'assets/clips/ai-ugc-samsung-vs-iphone.mp4',
    thumb: 'assets/thumbs/08.jpg',
    title: 'AI UGC: Samsung vs iPhone',
    kind: 'UGC',
    cat: 'ugc',
    ar: 'wide',
    alt: 'Woman in a white t-shirt standing in a cafe and looking at the camera',
    desc: 'An AI-generated UGC-style video that compares Samsung and iPhone, made in the style of a creator review.',
    q: 'ai ugc samsung iphone creator review comparison 16:9 landscape'
  },
  {
    clip: 'assets/clips/ai-jewelry-showcase.mp4',
    thumb: 'assets/thumbs/09.jpg',
    title: 'AI Jewelry Showcase',
    kind: 'Product & ads',
    cat: 'product',
    ar: 'vertical',
    alt: 'Woman between white curtains wearing gold rings, a necklace, earrings and a cuff bracelet',
    desc: 'An AI-generated product video that shows off a gold jewelry set: rings, a necklace, earrings and a cuff.',
    q: 'ai jewelry showcase gold rings necklace earrings cuff vertical ads advert'
  },
  {
    clip: 'assets/clips/ai-podcast-heart-to-heart.mp4',
    thumb: 'assets/thumbs/11.jpg',
    title: 'Heart to Heart: AI Podcast Video',
    kind: 'Podcast',
    cat: 'podcast',
    ar: 'vertical',
    alt: 'Host with headphones at a studio microphone, with a Heart to Heart Podcast name tag',
    desc: 'An AI-generated podcast video with a host, a studio setting and a branded name tag.',
    q: 'heart to heart ai podcast host studio name tag vertical'
  },
  {
    clip: 'assets/clips/ai-podcast-99-quit.mp4',
    thumb: 'assets/thumbs/12.jpg',
    title: 'AI Podcast Video: The 99% Quit Here',
    kind: 'Podcast',
    cat: 'podcast',
    ar: 'vertical',
    alt: 'Man at a laptop in a high-rise apartment, with the caption The 99% quit here',
    desc: 'An AI-generated podcast-style video with bold on-screen text and captions, set in a high-rise apartment.',
    q: 'ai podcast 99% quit bold text captions high-rise apartment vertical'
  }
];
