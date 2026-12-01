/* The types of AI video shown in the "Services" section on the home page.

   TO EDIT: change the text, delete a block you do not offer, or copy a block to add a new type.
     title   the name of the video type
     desc    one or two sentences about it
     tags    short labels shown under the text (formats, length, extras)
     sample  (optional) the clip path of one of your videos in videos.js. The card then shows
             "Watch an example" and plays that video in the player. Leave it out and the card
             shows "Ask about this", which jumps to the contact form.
     icon    one of: phone, diamond, bag, mic, film, book, user, spark
*/
window.SERVICES = [
  {
    title: 'UGC-style ads',
    desc: 'Creator-style videos that sell a product or an app, with the look of a real review and none of the shoot.',
    tags: ['9:16 vertical', 'Captions', 'Review & comparison formats'],
    sample: 'assets/clips/ai-ugc-video.mp4',
    icon: 'phone'
  },
  {
    title: 'Product & jewelry showcases',
    desc: 'Close, polished product shots for rings, watches, beauty, skincare and more, built to stop the scroll.',
    tags: ['Vertical & landscape', 'Macro detail', 'Music & sound'],
    sample: 'assets/clips/ai-kimberfire-diamond-ring-ad.mp4',
    icon: 'diamond'
  },
  {
    title: 'Fashion & brand ads',
    desc: 'Lifestyle scenes, models and locations for clothing, bags and brand campaigns, without a studio or a crew.',
    tags: ['Lifestyle scenes', 'Brand campaigns', 'Captions'],
    sample: 'assets/clips/ai-la-fashion-boutique-ad.mp4',
    icon: 'bag'
  },
  {
    title: 'Podcast & talking-head visuals',
    desc: 'Hosts, studios and branded looks for shows that need video, plus short clips cut for social.',
    tags: ['AI host & studio', 'Name tags & captions', 'Social clips'],
    sample: 'assets/clips/ai-podcast-heart-to-heart.mp4',
    icon: 'mic'
  },
  {
    title: 'Promos & motion graphics',
    desc: 'Animated promos with product screens, feature callouts, countdowns and price drops, timed to music.',
    tags: ['Feature callouts', 'Animated UI', '15–30 seconds'],
    sample: 'assets/clips/nadare-switch-brand-ad.mp4',
    icon: 'film'
  },
  {
    title: 'Educational & explainer videos',
    desc: 'Complex ideas turned into short, clear videos with an AI presenter, animated visuals and on-screen text.',
    tags: ['AI presenter', 'Animated visuals', 'Slides to video'],
    icon: 'book'
  },
  {
    title: 'AI presenters & avatars',
    desc: 'A consistent on-screen face for announcements, training, sales and updates, in any language you need.',
    tags: ['Spokesperson', 'Multi-language', 'Brand look'],
    icon: 'user'
  },
  {
    title: 'Concept & cinematic scenes',
    desc: 'A script or an idea turned into a finished short video, with AI-generated scenes, b-roll and sound.',
    tags: ['Script to screen', 'Cinematic b-roll', 'Mixed AI & real footage'],
    icon: 'spark'
  }
];

/* What comes with every project, shown under the cards. */
window.SERVICE_INCLUDES = [
  'Script & shot planning',
  'Captions & on-screen text',
  'Music & sound',
  'Every size: 9:16, 1:1, 16:9',
  'Revisions until it is right'
];
