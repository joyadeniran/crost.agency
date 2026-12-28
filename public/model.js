// Crost for Agencies. Single source for the fictional launch, its evidence and all three systems.
const draft = {
  client:'Rilo', project:'Zobo launch', brief:'Make our zobo the drink you bring when they say, “Don’t bring anything.”',
  objective:'Give guests a reason to choose Rilo over the usual bottle on the way to dinner.',
  audience:'People heading to a friend’s place in Lagos, often at short notice.',
  constraints:'Say zobo on the front. Show the 330 ml can. Keep the drink recognisably red.',
  channels:'Corner shop, phone and neighbourhood posters', deliverables:'Can front, launch poster and mobile page',
  date:'Friday, before the internal review', policy:'Fictional concept only. No health or sourcing claims. No publication.',
  question:'Can Rilo feel thoughtful to bring and easy for the host to serve?'
}
const evidence = [
 ['The ingredient','Zobo gets its colour from roselle. Dried calyces are used to make the drink.','Show the calyx close up. Verify the variety and formulation before printing.','TETFund repository, §2.6.1','https://teras.tetfund.gov.ng/api/asset/document/b50ce908-ccf4-4dcf-9cff-692753cc9479#page=33'],
 ['The host','Drink-Up markets hand-brewed zobo for hosts and event orders.','Try speaking to the guest on the way over. Test whether bringing one can or a pack feels right.','Drink-Up Zobo','https://www.drinkupzobo.com/'],
 ['The occasion','Efizzy describes zobo through home and celebrations.','A quiet glass after dinner could make room for a different occasion. Check whether the image still reads as zobo.','Efizzy, Our story','https://drinkefizzy.com/pages/our-story']
]
const routes = [
 {name:'The extra chair', theme:'Invitation', shot:'Seat', alt:'A woman laughing with a glass of cold red zobo against a blue sky.', line:'There’s always room.', rev:'Pull up a chair.', note:'Give the guest something to do. Try an invitation instead of a statement.',
 idea:'Everyone knows the shuffle when one more person arrives. Make Rilo the welcome that comes with the extra chair.',
 promise:'I belong here.', original:'The guest brings the welcome.', relevance:'Directly answers the dinner invitation.', diff:'The guest’s gesture leads, ahead of the recipe.', cost:'One portrait session and a simple two-ink label.', risk:'The laughter could sell any drink. Keep the ruby glass and the word zobo together.', type:'Shrikhand', font:'shrikhand', colors:['#AC2604','#FFF2C9','#BF3700','#70C9F0'], rule:'Meet the guest at eye level. Keep the glass in frame. Lift the name on the same angle as a raised toast.', device:'An upward sweep', move:'A quick lift, followed by a soft landing.', serve:'Chill a few cans. Put an extra glass on the table before the doorbell rings.', tag:'Pour for one more', next:'Sunday lunch invitation', why:'The only route that gives the guest a role in the story. Start here if the dinner invitation matters most.'},
 {name:'Red by nature',theme:'Ingredient',shot:'Red',alt:'Red roselle calyces and green leaves on a pink field.',line:'Botanical by nature.',rev:'Meet the red in zobo.',note:'Name the drink and make the redness the hook. Avoid a vague naturalness claim.',
 idea:'Turn the can into a botanical plate. The guest arrives with a beautiful object and a detail worth talking about.',
 promise:'I brought something worth a closer look.', original:'Make the calyx a cover star.', relevance:'Gives the guest a conversation opener.', diff:'A field journal on a drinks shelf.', cost:'Confirm the plant, then shoot one macro study.',risk:'It could read as skincare. Lead with zobo and show a can in retail.', type:'Bodoni Moda',font:'bodoni-moda', colors:['#6D0628','#FFB9D5','#FDEADA','#5D6A31'], rule:'Frame one calyx as a botanical plate. Pair the red with pale pink and caption each crop like a field note.',device:'A botanical plate',move:'A measured reveal from stem to crown.',serve:'Pour it cold into clear glasses. Let the colour start the conversation.',tag:'Roselle study 01',next:'An ingredient card',why:'Lead with this if the brief shifts toward a distinctive shelf presence. Make the ingredient recognisable at arm’s length.'},
 {name:'After the noise',theme:'Ritual',shot:'Slow',alt:'Amber light through a glass of dark red hibiscus and ice.',line:'The night is yours.',rev:'Stay for one more story.',note:'Make the scene feel shared. Name the small moment after everyone else goes home.',
 idea:'Own the ten minutes after the plates are cleared. A slow pour gives two friends an excuse to stay at the table.',
 promise:'We have a little more time.', original:'Put the end of dinner first.',relevance:'Offers the host a final small ritual.',diff:'Stillness where others sell celebration.', cost:'Controlled tabletop light and a legibility proof.',risk:'The glass could suggest spirits. Pair it with zobo and the can. Test the read before launch.', type:'Marcellus',font:'marcellus', colors:['#320D0A','#FFD791','#B84921','#F6E5CD'],rule:'Hold a deep wine shadow above the glass. Let one band of light cross the frame. Give the capitals breathing room.',device:'A bar of evening light',move:'A slow pass of light, then stillness.',serve:'Clear the plates, leave two glasses. Pour slowly over one large cube of ice.',tag:'The evening pour',next:'An after-dinner menu',why:'Choose this if the client wants a quieter, more premium occasion. Validate the risk of confusion with alcohol first.'}
]
const faq=[
 ['What does the paid pilot cost?','Pilots start from ₦350,000 for one brief. We agree a fixed fee in writing before work starts, with scope, timing and any extra production costs in the quote. There’s no subscription or checkout.'],
 ['How does AI take part?','AI helps frame questions, compare evidence and draft copy and imagery. People check the sources and the craft. All three Rilo routes were prepared for this demo, and no live generation runs here.'],
 ['Will this replace my designers?','Your team brings the client context, taste and critique. Crost helps prepare the first round so you can spend the review deciding what deserves more work.'],
 ['Can we use a confidential brief?','Start with a redacted outline. Agree confidentiality, permitted providers, retention and any exclusions before sharing client files. Only the fictional Rilo example is available here. Keep client work off this demo.'],
 ['Who owns the work?','Agree rights, licences and source access in writing before the pilot. The pack should identify generated material and any third-party restrictions. Exclusivity and trademark clearance need separate review.'],
 ['Who approves client work?','Your creative director chooses a direction. Your agency handles the client conversation and gets a separate sign-off. No choice in this sample sends or publishes anything.'],
 ['What can we edit?','The pilot scopes an internal review PDF, editable layouts and brand rules. In this sample, download SVG artwork, text, HTML and colour tokens. Photographs stay as image files.'],
 ['How long does it take?','Timing starts with a complete brief and a named reviewer. We’ll agree a review date together. We’re testing how quickly a first draft can be useful. Research, validation and production each need their own time.']
]
const examples=[
 ['A pitch on Friday','The team has one afternoon to decide what goes in the room. Compare three opening ideas, cut two and take a reason for the third into the pitch.'],
 ['A familiar name, a new look','The client loves the name and hates the shelf presence. Keep the name fixed and test the same pack front three ways before commissioning the range.'],
 ['Next month’s campaign','The client wants a different occasion with the same voice. Open the chosen route’s rules, reuse its lettering and try a fresh line against the last one.']
]
