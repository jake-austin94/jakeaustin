// Add a prompt: copy a block, change the words. The first six show on the home page, and only those.
// "video" is optional: paste a link and a "Watch the video" button appears.
window.PROMPTS = [
{title:"Sound like me",about:"Emails in your own voice",colour:"#bee5fc",icon:"pen",video:"",text:`I'm going to paste 10 emails I've sent. Read them and describe how I write: greeting, sign-off, sentence length, words I use a lot and words I never use. Then turn that into a style guide I can paste into any chat, so you draft emails that sound like me. Don't make me sound more formal than I am.

[paste emails]`},
{title:"Find what to automate",about:"Your three biggest time-savers",colour:"#d9e1fd",icon:"spark",video:"",text:`Interview me about my working week, one question at a time, to find jobs I could hand to AI. Ask how often each one happens, how long it takes and what goes wrong. After about ten questions, rank the top three by hours saved and tell me which to start with and why.`},
{title:"Notes to quote",about:"Rough notes in, clear quote out",colour:"#c6ddfc",icon:"doc",video:"",text:`Turn these rough notes into a clear quote email. Say what I'll do, in what order, what's included and what isn't. Use plain English. Leave the price exactly as I've written it. If something the customer would ask about is missing, list it at the end for me and don't make it up.

[paste notes]`},
{title:"Plan my week",about:"A messy list, sorted",colour:"#ceeff9",icon:"cal",video:"",text:`Here is everything on my plate and the hours I have this week. Sort it into: must happen, should happen, can wait, and someone else could do it. Then give me a realistic day-by-day plan with gaps for things going wrong. If it won't all fit, say so and tell me what to drop.

[paste list and hours]`},
{title:"One idea, five posts",about:"A week of content from one note",colour:"#e6e4fe",icon:"chat",video:"",text:`Write five short social posts from the notes below: one that teaches something, one story, one common mistake, one question to start a chat, and one that invites people to get in touch. Only use facts from my notes. No hashtags, no clichés and no made-up numbers.

[paste notes]`},
{title:"Explain it simply",about:"Contracts, letters and small print",colour:"#d6eafd",icon:"search",video:"",text:`Explain this document to me in plain English. Tell me what it asks me to do, by when, what it costs, and anything unusual. Quote the exact line each point comes from so I can check it. List what I should ask a professional before I sign or reply.

[paste text, with personal details removed]`},
{title:"Reply to a review",about:"Good, bad or unfair",colour:"#c6ddfc",icon:"chat",video:"",text:`Write a reply to this review of my business. Two or three sentences. Mention one specific thing they said. No clichés. If the review is negative, stay calm, don't argue and offer one clear next step.

[paste review]`},
{title:"Meeting to actions",about:"Who does what, by when",colour:"#d9e1fd",icon:"doc",video:"",text:`Turn this transcript into a short summary: decisions made, actions with a name and a date, and questions still open. If nobody was named for an action, write "no owner" and don't guess. Then draft a follow-up email I can send to everyone who was there.

[paste transcript]`},
{title:"Argue with my idea",about:"Find the holes before you spend",colour:"#ceeff9",icon:"spark",video:"",text:`I'm about to spend time or money on the idea below. Don't be nice about it. Give me the three strongest reasons it could fail, what would have to be true for it to work, and the cheapest test I could run this week to find out.

[describe your idea]`}
];
