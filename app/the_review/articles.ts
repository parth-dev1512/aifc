// Issue 1 of Ashoka's Impact Finance Review, taken word for word from the
// print edition. The index page and every article page read from here.

export type Block =
  | { type: "p"; text: string }
  /** Narration of the event itself, set in italics in print. */
  | { type: "italic"; text: string }
  /** Short stage notes between sections, set smaller in print. */
  | { type: "note"; text: string }
  | { type: "h"; text: string }
  | { type: "quote"; text: string; cite?: string }
  | { type: "list"; intro?: string; items: string[]; outro?: string }
  | { type: "panelists"; people: string[] };

export type Article = {
  slug: string;
  /** "Theme" for the editors' note, otherwise the article number. */
  number: string;
  /** Title as it appears in the issue's index. */
  indexTitle: string;
  title: string;
  subtitle?: string;
  /** Shown on the index under the title. */
  author: string;
  byline: string[];
  body: Block[];
};

export const issue = {
  name: "Ashoka’s Impact Finance Review",
  number: "Issue 1",
  date: "December 2026",
  tagline: "Six articles on proving what impact finance promises",
  email: "impactfinance@ashoka.edu.in",
  instagram: {
    handle: "@impactfinance.ashoka",
    url: "https://www.instagram.com/impactfinance.ashoka/",
  },
};

const PANEL_1 = "Panel 1 · Capital for Resilience";
const PANEL_2 = "Panel 2 · Equity in the Transition";

export const articles: Article[] = [
  {
    slug: "proof-of-impact",
    number: "Theme",
    indexTitle: "Proof of Impact: who pays, what counts, and how we know.",
    title: "Proof of Impact",
    subtitle: "who pays, what counts, and how we know.",
    author: "Theme",
    byline: ["Theme / Chief Editor’s Note"],
    body: [
      { type: "quote", text: "An impact claim is only worth as much as the evidence behind it." },
      {
        type: "p",
        text: "Proof of Impact is the idea that an impact claim is only worth as much as the evidence behind it. Impact finance asks capital to earn a return and do some good, but “good” is easy to promise and hard to show, so the field leans on labels, frameworks and ratings to turn intent into something an investor can check. This issue asks what counts as proof, who gets to decide, and how far a reader should trust it.",
      },
      {
        type: "p",
        text: "In India, SEBI’s BRSR Core requires independent assurance on a set of key sustainability indicators for the largest listed companies, and ESG rating providers have been a regulated category since 2023. In February 2026 SEBI set up a working group to review those rating-provider rules and improve their transparency and reliability, a sign that the regulator itself sees a gap between a score and the truth.",
      },
      {
        type: "p",
        text: "Across the world, the European Commission proposed overhauling the Sustainable Finance Disclosure Regulation (SFDR) in November 2025, replacing the Article 8 and 9 labels with three product categories (Sustainable, Transition and ESG Basics) that carry minimum criteria. The same push shows up in ESMA’s fund-naming guidelines, which limit terms like “sustainable” and “green” unless a fund meets set thresholds, and in the ISSB standards now being adopted by regulators worldwide.",
      },
      {
        type: "p",
        text: "Articles 01 and 02 ask whether impact can be shown at all: 01, from our Impact Finance Conclave, asks who pays, who benefits and who carries the risk, and why capital moves only once returns become visible, while 02 asks whether a “green” label can be trusted and the proceeds traced to an environmental outcome.",
      },
      {
        type: "p",
        text: "Articles 03 and 06 cover the tools that try to answer that question: 03 looks at standardised frameworks, the shared rulebooks for defining and measuring impact, and 06 tests ratings, asking what a score means when two agencies grade the same company, Adani Green Energy, so differently.",
      },
      {
        type: "p",
        text: "Articles 04 and 05 show the theme applied, in a sector and in the field: 04 in EdTech, where social viability does not automatically become commercial viability, and 05 through AIFC’s regenerative tourism project with Himalayan Eco.",
      },
      {
        type: "p",
        text: "Read in order, the issue moves from the question, to the tools, to the test. Throughout, no single number or label is treated as the final answer, each is a starting point to examine.",
      },
      { type: "note", text: "- From the Editors in Chief: Mrigank Mukherjee & Manvi Agarwal" },
    ],
  },
  {
    slug: "who-pays-who-benefits-who-carries-the-risk",
    number: "01",
    indexTitle: "Who Pays, Who Benefits, Who Carries the Risk",
    title: "Who Pays, Who Benefits, Who Carries the Risk",
    author: "Mrigank Mukherjee",
    byline: [
      "Written by Mrigank Mukherjee",
      "Contributed by: Ananya Mall, Dhruv Behera, Charvi Patel, Siddhanth Shayelesh, Saanvi Mehrotra, Trisha Gandhi, Kshiti Goyal, Aryan Jain",
    ],
    body: [
      {
        type: "p",
        text: "Ashoka’s Impact Finance Club conducted its first-ever conclave online on 13 November 2026. The Conclave consisted of two panels, in which the conversations kept returning to: who funds climate action, who is protected by it, and who is left to absorb the loss.",
      },
      {
        type: "p",
        text: "In this article, we discuss what our esteemed panelists said and how we can observe the patterns they point out in real life.",
      },
      {
        type: "italic",
        text: "The event began with Anandini Agrawal (the club’s co-president) welcoming attendees, introducing the Club and its work, thanking the speakers, and explaining the format of two panels moderated by the Club's student directors, with time set aside for audience questions. This was followed by Panel 1, which looked at where climate money needs to go and who pays for resilience.",
      },
      { type: "h", text: "Panel 1: Capital for Resilience" },
      {
        type: "panelists",
        people: [
          "Professor Shawn Cole, John G. McLean Professor of Business Administration at Harvard Business School and co-founder of Precision Development",
          "Dr Vishal Gandhi, Founder and CEO of Bio-X Venture Advisors and Chief Investment Officer of Indian Healthcare Angels",
          "Payal Negi of the Climate Policy Initiative (CPI)",
        ],
      },
      {
        type: "p",
        text: "This panel confronted the asymmetry of money, flowing easily into assets that earn revenue, but drying up when it comes to riskier and unproven models such as protecting people from droughts. It addressed who pays for these riskier projects and how we can prove and measure their impact. This impact is especially tough to measure since it provides returns in the form of avoided losses. The discussion also ranged from returns to impact investing to healthcare and agriculture.",
      },
      {
        type: "p",
        text: "When asked what kind of investor India needs, Professor Cole’s message for India was that clearer data on fund returns would do more to mobilise capital than any new slogan. His argument was that capital moves when returns become visible. Impact investing is mostly private and rarely reported, so he turned to the International Finance Corporation (IFC), whose cash flows go back decades, and found that a portfolio built with an impact lens could still earn market-level returns. This is something we can see in the published record. The equity study he co-authored, now in Management Science (March 2026), puts the IFC's full equity portfolio at a public market equivalent (PME) of 1.15 against the S&P 500 before fees, and roughly 0.96 to 0.97 after hypothetical fees, which the authors read as performing about as well as the index.",
      },
      {
        type: "p",
        text: "We then asked Ms. Negi how much of India's climate finance goes to adaptation rather than mitigation. In the Impact Investing context, Mitigation means reducing the cause of climate change (say: cutting GHG emissions), whereas Adaptation means coping with the effects of climate change (say: flood defences). She said that of every 100 rupees tracked, roughly 82 go to mitigation and 18 to adaptation. CPI's Landscape of Green Finance in India shows this, with annual average flows of $100.4 billion, made up of $81.9 billion for mitigation and $18.5 billion for adaptation. The cause of this goes back to the earlier point of Adaptation spending leading to avoided losses rather than bookable gains or revenues.",
      },
      { type: "quote", text: "Capital moves when returns become visible.", cite: PANEL_1 },
      {
        type: "p",
        text: "The same gap came up at COP31 this week. COP30 had pledged to triple adaptation finance by 2035 (Official UN Source unavailable) without attaching a number. A COP31 draft on 16 November tried to fix that with at least $120 billion a year, but the revised draft dropped the figure while keeping the pledge and an \"Antalya-to-Addis\" roadmap. The UNEP Adaptation Gap Report 2026 puts international public adaptation finance at $28.2 to $31.7 billion in 2024.",
      },
      {
        type: "p",
        text: "The panel was then asked whether private investors can make money from resilience or whether it needs public money. Professor Cole's answer answered both questions affirmatively since some projects pay for themselves, while others serve households with no spare rupee to invest. Dr Gandhi spoke from experience that catalytic capital can work and even surpass commercial capital (assumption by the panelist), recalling the IFC's investment in Max Healthcare, which in 2026 plans to grow from about 6,500 to over 10,000 beds. Ms Negi provided the framework of asking who benefits and who pays. A flood barrier around a coastal factory is a private investment, while one protecting a city is a public good, so the instrument must follow the beneficiary.",
      },
      {
        type: "p",
        text: "Dr Gandhi was then asked how to build a business around avoided loss. He pointed to matching the type of money to the stage of the startup: philanthropic and blended capital to cover early losses, government-backed credit guarantees to make lending possible, and support that lasts the five to seven years it can take to reach a viable business.",
      },
      {
        type: "p",
        text: "Ms Negi was asked about the roadmap towards $1.3 trillion in climate finance for developing countries, and explained that the money sits in a global pool, rather than being allocated, countries compete for it. The only way India can avail funds is a pipeline of projects with defined financial structures, feasibility studies and named owners. The Baku to Belém Roadmap to $1.3T is due its first implementation update at COP31, and as Panel 2 will show, one Indian state had already begun building exactly such a pipeline.",
      },
      {
        type: "p",
        text: "Past research done by Professor Cole showed that rainfall insurance in India was purchased by farmers based not on climate risk but on trust, cash in hand and awareness. When asked about this, he said early products failed on design, with high basis risk and expensive distribution.",
      },
      {
        type: "list",
        items: [
          "Basis risk is the gap between what insurance pays and what the farmer actually loses, if it’s too high no one buys the insurance.",
          "Selling small policies to many scattered farmers costs a lot relative to the premium leading to expensive distribution.",
        ],
      },
      {
        type: "list",
        intro: "He explained that",
        items: [
          "Partner-led distribution (reaching out to farmers through partners like SEWA rather than directly)",
          "India's payment rails (using UPI to enhance quick payments)",
          "Bundling with loans (building the premium into a loan that farmers already need)",
        ],
        outro: "could help.",
      },
      {
        type: "p",
        text: "India offers a live example in the Self-Employed Women's Association (SEWA) parametric heat insurance, which is a textbook case of basis risk: in the 2023 pilot the trigger was set too high, and even very hot days produced no payout. The current trigger is 43°C for two consecutive days.",
      },
      {
        type: "p",
        text: "Both Ms. Negi and Dr. Gandhi, when asked which financial instrument could get money flowing into adaptation, mentioned insurance. Dr Gandhi called it a hedge for thin-margin value chains, and Ms Negi described it as an enabler that gives lenders the comfort to finance adaptation, although it cannot replace physical protection.",
      },
      { type: "quote", text: "The instrument must follow the beneficiary.", cite: PANEL_1 },
      { type: "note", text: "The Panel ended with a round of questions and Answers from the participants." },
      {
        type: "note",
        text: "Once Panel 1 ended, Lakshmishree (The Club’s Co-President) thanked the panelists, recapped it as the conversation on where climate money needs to go, and introduced Panel 2, which asks who the money reaches and who carries the risk along the way.",
      },
      { type: "h", text: "Panel 2: Equity in the Transition" },
      {
        type: "panelists",
        people: [
          "Aravindan Srinivasan, Executive Director of the Climate Action Platform at AVPN, a network of social investors and funders across Asia",
          "Adil Chitalwala, Vice President at Peak Sustainability Ventures",
          "Anuj Sharma, founder of Alcazar Impact, which backs enterprises that mainstream capital overlooks",
        ],
      },
      {
        type: "p",
        text: "Panel 1 of the conclave asked where climate money needs to go. This panel asked who it reaches and who carries the risk along the way. It covered ready-to-fund project pipelines, blended finance, the role of philanthropy, investing beyond the big cities, and what makes a transition \"just\".",
      },
      {
        type: "p",
        text: "Mr Srinivasan opened with an example of what philanthropy does best. A pipeline is a list of vetted climate projects that are ready for funders. At AVPN's Delhi conference, Maharashtra presented one that took around 18 months to prepare, and he noted that nobody pays for this preparation work. ThePrint reported it as a $1 billion pipeline unveiled with AVPN on 25 to 27 August. A pilot of 15 or 16 electric trucks could grow to about 2,500. The economics didn't work for a private company at first, so philanthropic money, which he called \"gold dust\", and government policy signals made it possible for a private investor to come in. This is the kind of pipeline Ms Negi described in Panel 1.",
      },
      {
        type: "p",
        text: "Mr Chitalwala was then asked about “transition investing” (backing companies that aren't green yet but are moving that way). His test was the second-order effect: does the company genuinely fit into its customers' plans to cut emissions, lower their costs, and have a real market, or does it just sound good in the narrative? The same question came up at COP31, where a coalition led by France and Panama fought to restore fossil-fuel language that a draft had removed, while the text kept a goal to raise electricity's share of final energy to 35 per cent by 2035.",
      },
      {
        type: "p",
        text: "Mr Sharma was asked what big investors get wrong about enterprises. By his account, more than 90 per cent of Indian impact investing lands in three cities, and many funds back near-identical founders and models. He described Alcazar's \"lighthouse\" approach of backing rooted local founders, including a Kashmir startup that he says now employs 846 people and is profitable.",
      },
      {
        type: "p",
        text: "The panel was then asked whether blended finance, which mixes public or philanthropic money with private money to reduce risk, is making climate finance fairer. Mr Srinivasan said it must be judged deal by deal on additionality: would the deal have happened without the structure?",
      },
      {
        type: "list",
        intro: "In most cases this means:",
        items: [
          "A viability gap fund (public money that fills the gap, making a project workable)",
          "Data so lenders can assess risk",
          "A residual-value guarantee, which covers what a used product will be worth because lenders couldn't price that.",
        ],
      },
      {
        type: "p",
        text: "Mr Chitalwala said India has done well on equity and development finance institutions (DFIs, state-backed lenders like the IFC) but poorly on debt, since banks are reluctant to accept thinner margins for impact. Mr Sharma said there is no free money, too much of it comes from Europe and the US, and farmers are rarely in the room where these deals are designed. He emphasized the importance of bringing those affected by deals to the negotiation table itself. Convergence data supports his point: local capital is under 20 per cent of blended finance flows.",
      },
      { type: "quote", text: "Local capital is under 20 per cent of blended finance flows.", cite: PANEL_2 },
      {
        type: "p",
        text: "Mr Srinivasan was asked whether philanthropy is being asked to take too much first-loss risk (taking the first losses so other investors are protected). His answer was that currently it takes too little. CSR money works in one-year cycles. He pointed to the World Bank's Philanthropy Hub, launched on 12 October in Bangkok with AVPN as a co-convener, and contrasted Asia with Africa, where Rockefeller backs Mission 300, which aims to connect 300 million people to electricity.",
      },
      {
        type: "p",
        text: "Mr Chitalwala was asked who takes the loss when a transition investment fails. Equity holders (the owners and investors) go first. In power, losses can pass to the distribution companies that supply electricity, depending on regulated tariffs. A failure can also hurt hard-to-abate sectors like cement and steel that rely on the new technology. Mr Sharma was asked what a deal built around a community, not a fund's timeline, would look like.",
      },
      {
        type: "p",
        text: "He said five-year exits have rarely happened in India. Alcazar writes impact goals into its term sheets from day zero and protects founders' land and heirlooms from forced exits.",
      },
      {
        type: "p",
        text: "The moderators then turned to a just transition, which means moving to clean energy without leaving workers and communities worse off. Mr Srinivasan's test was to say who benefits and who pays/gets harmed. If the answer isn't equitable, it is an investment, not a just one. A solar farm whose power goes to a data centre while the neighbouring village stays dark doesn't qualify.",
      },
      {
        type: "p",
        text: "The panel was then asked how impact is measured in a just transition. Mr Sharma said the aim is not just to report impact but to act on it. His concern is that reporting frameworks are often designed in Europe and handed to startups in developing countries, which find the metrics hard to understand because they depend on that money. He noted that two of his entrepreneurs were at COP31, one running what he called the world's first artificial-glacier startup. His startup directly helps only about 15 farmers in a high-altitude village, while millions live downstream. He said it needs a way to report that wider impact, and that he was pushing for more inclusive frameworks at COP31.",
      },
      {
        type: "p",
        text: "Mr Chitalwala said his fund looks at every deal through two lenses, commercial opportunity and impact. Each deal is scored against dozens of impact parameters that depend on its sector, and it goes to the investment committee (IC), the group that approves the fund's deals, with both the company's impact and the impact of its wider subsector. The IC can reject a deal with strong commercial prospects if the impact is weak.",
      },
      {
        type: "quote",
        text: "The IC can reject a deal with strong commercial prospects if the impact is weak.",
        cite: PANEL_2,
      },
      {
        type: "p",
        text: "Mr Srinivasan said impact must be the first filter, not the last one applied after the commercials are done. Investors should start with a clear impact thesis, meaning a plain statement of who benefits and how. As an example, portable cooling devices that office workers can afford don't help farm or construction workers in direct heat, so a company selling them shouldn't call it just transition.",
      },
      {
        type: "note",
        text: "Panel 2 then wrapped up with advice for students and an audience Q&A, followed by the closing remarks from Club co-founder Krish Goyal.",
      },
      { type: "h", text: "Closing" },
      {
        type: "p",
        text: "Club co-founder Krish Goyal closed the evening by noting that this was the first conclave in the Club's two-year history, that a second edition will be held in person next semester, and that the Club is working on an International Network for Students in Impact Finance with chapters on campuses across the globe.",
      },
      {
        type: "p",
        text: "Taken together, the two panels made one argument from two sides. Panel 1 showed that resilience struggles to attract capital because its payoff is avoided loss and the data and structures to price it are thin, so public and philanthropic money must absorb the first risk. Panel 2 asked who ends up carrying that risk and who benefits, and insisted that pipelines, additionality and \"just\" be tested by naming the beneficiary and the payer. Antalya, where a dollar figure for adaptation finance appeared and vanished within days, was a live demonstration of both.",
      },
    ],
  },
  {
    slug: "green-bonds-and-attribution",
    number: "02",
    indexTitle: "Green Bonds and Attribution",
    title: "Green Bonds and Attribution",
    author: "Dhruv Behera",
    byline: ["Written by Dhruv Behera · Edited by Mrigank Mukherjee"],
    body: [
      {
        type: "p",
        text: "Green bonds operate the same way as regular bonds, with the issuer initially borrowing money from investors and allocating these proceeds towards preferably long-term “green” projects, which include sustainable water management, renewable energy plants, biodiversity and environmental restoration, and pollution prevention. While classic bonds are used to fund operations and projects in a strictly “corporate” sense, green bonds use proceeds from the money borrowed to achieve environmental benefits and impacts. This is where a complication lies.",
      },
      {
        type: "p",
        text: "According to TheCityUK, green bonds accounted for nearly 93.1% of global green finance from 2012 to 2021. They have been successfully utilised by financial institutions across the private and public sectors and raise capital specifically for environmentally driven “green” projects and missions, while providing a secondary motivation for investors, as they combine capital-gains profit with climate and sustainability goals. The sheer volume of Green Bonds in global green finance only increases the importance of taking interest in how they’re regulated.",
      },
      {
        type: "p",
        text: "It is incredibly difficult to show how the proceeds invested can directly be linked to environmental benefits, and it is important we ensure that it isn’t easy for a company to label and disguise a bond as “green” and direct proceeds towards the corporate objective of profit or any other business expenditures. For this reason, it is essential to rigorously define a framework for the basis to label these bonds as “green”. The most conventional framework that exists today is the ICMA’s (International Capital Market Association) Green Bond Principles: These principles rigorously define four criteria that promote transparency, disclosure and integrity in the process of labelling a bond as “green” in the first place. These four principles make sure that investors understand where their proceeds are allocated and make sure that these environmental objectives are actually achieved.",
      },
      {
        type: "p",
        text: "The four objectives are the use of proceeds, the process for project evaluation, the management of proceeds and reporting.",
      },
      {
        type: "p",
        text: "The first criterion (use of proceeds) makes it necessary for the issuer to provide clear, transparent environmental objectives, as these environmental objectives are the basis of the bond.",
      },
      {
        type: "p",
        text: "The second criterion ensures that the issuer provides a clear explanation or reasoning for the specific environmental project chosen and why that project contributes to the entity’s sustainability goals and missions.",
      },
      {
        type: "p",
        text: "The third criterion mandates tracking of the proceeds by the issuer. This means that the issuer should actively track the allocation of the proceeds while also elaborating on any unallocated proceeds.",
      },
      {
        type: "p",
        text: "The last criterion makes it necessary for the issuer to publish reports on the allocation of these funds on a timely basis (usually annually). This criterion specifically prevents these proceeds from being disguised as “environmental funds” while being utilized as corporate funding.",
      },
      { type: "h", text: "Apple: A Credible Green Bond Case Study" },
      {
        type: "p",
        text: "Among the major corporate issuers of green bonds that exist today, Apple is one of the most prominent ones. Since 2016, it has issued a total of 4.7 billion dollars in green bonds, with roughly $3.4 billion allocated by FY 2023. They publish annual reports on their green bonds in accordance with ICMA’s Green Bond Principles. Despite being a corporate giant, we infer Apple's “Green Bonds” as a longstanding commitment to sustainability rather than a loose greenwashed label.",
      },
      {
        type: "p",
        text: "A major percentage of Apple’s green bonds have been used to finance renewable energy projects. These projects weren’t randomly chosen either, with Apple’s largest climate challenge being its electricity consumption across its global supply chain. By supporting these clean energy programmes, Apple is attempting to shift the energy sources used by companies that manufacture its products.",
      },
      { type: "quote", text: "The question of attribution hangs over the head of any issuer of green bonds." },
      {
        type: "p",
        text: "Apple has also allocated its green bond proceeds to the Restore Fund, which invests in high-quality carbon removal. Apple has chosen this project as a form of “compensation” for a portion of emissions that are “unavoidably emitted” by them. This scenario specifically doesn't exactly add up since allocating these proceeds does not actually translate to reduced emissions of its own, but it abides by the green bond principles nonetheless.",
      },
      {
        type: "p",
        text: "Apple’s green bonds were analysed by second-party opinions from Sustainalytics, which validated that the sustainable projects chosen by Apple delivered positive environmental benefits and aligned with the first ICMA Principle. They also validated Apple’s governance process, in which Apple’s Environmental, Policy and Social initiatives team selected and chose the green projects which aligned with their sustainability goals.",
      },
      {
        type: "p",
        text: "Additionally, Ernst and Young LLP was another second-party organisation that evaluated Apple’s annual green bond reports and tracked its green-bond expenditures. The results of these independent analyses validated Apple’s compliance with the third and fourth green bond principles.",
      },
      {
        type: "p",
        text: "Although our examination so far shows that Apple’s green bond strictly complies with all four of ICMA’s green bond principles, the question of attribution hangs over the head of any issuer of green bonds.",
      },
      {
        type: "p",
        text: "In this case, attribution would mean a definitive link between the issuance of the green bond and the positive environmental outcomes. Since it is extremely difficult to scientifically prove that these positive outcomes were a direct result of the issuance of this green bond, who is to say that these environmental benefits wouldn’t have happened, regardless of the issuance of the green bond?",
      },
      {
        type: "p",
        text: "In the case of Apple, who is to say that the same environmental outcomes wouldn’t have happened if the proceeds were taken directly from their own cash flow rather than issuing a debt instrument? This leads us to a really big question with respect to the green bond market: How can attribution be evident using the ICMA’s green bond principles?",
      },
      {
        type: "p",
        text: "In its report, Apple describes the impact of an extremely broad range of initiatives and projects. It doesn’t go into the incremental effect of the green bond specifically, while still complying with these green bond principles. With the current green bond reporting regulation showing only the allocation of the proceeds in different sustainability projects, proving the actual environmental benefit derived from this injection of green bond proceeds is incredibly difficult. From this lens, the current green bond principles look insufficient, and perhaps adding another criterion that mandates the issuer to provide a definitive link between environmental benefits and the allocation of green bond proceeds would make more sense.",
      },
      {
        type: "p",
        text: "Although it is unrealistic to expect 100% accurate levels of attribution and additionality, Apple can still derive inspiration from other green bond issuers that go well beyond standard market practices in order to show a proper extent of attribution and additionality. An example of a green bond issuer that does this is Cassa Depositi e Prestiti (CDP), Italy’s national development bank. Its green bond framework is significantly more rigorous in terms of attribution and additionality compared to Apple's.",
      },
      {
        type: "p",
        text: "For starters, rather than reporting the total environmental benefits of a project, CDP compares an estimated value of emissions reduced as a result of the green bond debt instrument to a baseline scenario in which the project is financed through its own revenue streams or if the project is not financed at all.",
      },
      {
        type: "p",
        text: "This criterion passes the additionality test to a significantly higher degree compared to Apple’s methodology, which is one-dimensional and narrow in comparison.",
      },
      {
        type: "p",
        text: "CDP also improves its attribution factor by assigning an environmental impact attribution factor to its green bond. This factor is calculated using the ratio between the eligible amount of the loan disbursed by CDP and the total investment cost of the environmental project. What this means is that if, for instance, CDP funded 40% of a project, it reports only 40% of avoided emissions as attributable to the green bond.",
      },
      {
        type: "p",
        text: "Although Apple’s green bond framework complies with all of the GBP Principles to a sufficient degree, it's time to question whether we need to take a step forward to establish more concrete links between these environmental benefits and the green bond instrument.",
      },
      {
        type: "p",
        text: "It's time to question if the GBP are sufficient on its own to preserve integrity in the green bond market, and its time to question if going beyond current standard market practice is necessary to prevent greenwashing.",
      },
    ],
  },
  {
    slug: "standardised-frameworks-in-impact-finance",
    number: "03",
    indexTitle: "Standardised Frameworks in Impact Finance",
    title: "The importance and use of Standardised Frameworks in Impact Finance",
    author: "Ananya Jainendra Mall",
    byline: ["Written by Ananya Jainendra Mall · Edited by Mrigank Mukherjee"],
    body: [
      {
        type: "p",
        text: "Standardised frameworks are a set of thresholds that firms use within impact finance that guide them into making decisions for investments, allowing them to compare and review the impact their investment makes based on different criteria. Standardised frameworks thus play an irreplaceable role in this field (GIIN).",
      },
      {
        type: "p",
        text: "It is these frameworks that garner the impact investor’s trust on whether the investment is actually translating into measurable outcomes. Shared reporting standards are vital to ensure transparency amongst all stakeholders involved. Utilising frameworks allows an organization to set a common benchmark to compare their performance, providing them with an accurate field level to analyse their performance.",
      },
      {
        type: "p",
        text: "By providing consistent measurable indicators to showcase greater accountability, they can help with avoiding impact washing. Amit Bouri, the GIIN co-founder and CEO considers IRIS+, a standardized framework, the missing piece to letting investors compare their results against market performance, and how it “gets people speaking the same language.” (Bradford, 2021).",
      },
      {
        type: "p",
        text: "These metrics for comparing and setting standards fall under the category of Impact Measurement and Management (IMM), a broader process that entails multiple stages of planning, data collection, comparing investments and understanding risks. Setting standards supports one part of the larger process of IMM of monitoring performances in the market and figuring out the areas for improvement. It helps in measuring an investment and how it can be implemented to maximize impact for the people and environment. IRIS+ is one such framework.",
      },
      {
        type: "p",
        text: "This especially becomes helpful when considering the multinational nature of impact investing. Since a prominent part of capital flows from international investors and institutions, receivers of these investments must be able to clearly depict their performance of impact, and such common standards help in bridging this gap of locally generated impact and international investors.",
      },
      {
        type: "p",
        text: "IRIS was initially developed in 2008 by the Rockefeller Foundation, joined by Acumen Fund and B Lab (Coppola, 2024). They together came upon this catalogue that housed a set of standards that performed as guidelines for investors looking into impact investment, in order to thoroughly incorporate social and environmental factors into traditional investing.",
      },
      {
        type: "p",
        text: "The Global Impact Investing Network (GIIN) is a prominent industry leader in impact financing, which aims to create financial investments as the foundation of how social and environmental issues are solved. In 2019, they introduced a revised version known as IRIS+, which was an enhancement to the original catalogue for it to align better with others indicators such as the SDGs. While the original IRIS metrics were varied, they had limited data clarity and comparability, accounting to how the updated metrics were more streamlined, and provided how-to guides for upcoming new investors. Its accessibility remains one of its strongest standpoints as to why it is such an influential framework in this industry (CDVCA, 2019). Being easily available and free of charge, an extensive number of investors use it to analyse their investments, broadening the scope of comparison within investments done by translating investments into a common language across the board.",
      },
      {
        type: "quote",
        text: "Gets people speaking the same language.",
        cite: "Amit Bouri · GIIN co-founder and CEO",
      },
      {
        type: "p",
        text: "IRIS+ includes a large number of indicators in its catalogue, encompassing ways to measure activities ranging from the operational performance to the environmental performance of an organisation. A highlighting feature of the IRIS+ is its Core Metrics Sets, which are a curated list of indicators under specific impact objectives. These indicators were curated through the cooperation of three working groups that covered all the possible stakeholders who were charged with informing the development of IRIS+ which included the development of the IRIS+ Thematic Taxonomy, Core Metrics Sets and implementation guidance (GIIN).",
      },
      {
        type: "p",
        text: "This allows investors to flexibly navigate through the catalogue with more ease, as selections provide indicators relevant to the particular goal the organisation is working towards. The IRIS+ metrics help address the five key dimensions introduced by the GIIN - What, Who, How Much, Contribution and Risk.",
      },
      {
        type: "p",
        text: "Consider an instance where an organisation is planning to invest into a space of water filtration in a rural community.",
      },
      {
        type: "p",
        text: "Through the integration of IRIS+ metrics, they will be able to analyse various aspects underlying their investment, such as ‘Communities Served (PI2476)’, an IRIS+ indicator. Another complementing indicator they could employ is the ‘Client Individuals: Provided New Access (PI2822)’, which would help them articulate whether the people got access to clean water for the first time through the water filtration initiative, which is especially helpful since impact financing is intended to be directed towards newer and unrecognised areas.",
      },
      {
        type: "p",
        text: "This combination of metrics could help the organisation in assessing whether their investment has extended the clean water access to newer areas, and has been producing satisfactory amounts for the people. For instance, solely an increase in the number of communities served would indicate that the investment has been successful in generating impact to a certain extent. An alternative observation where ‘Client Individuals: Provided New Access (PI2822)’ does not rise simultaneously, would provide them guidance towards their investments and filtration capacities.",
      },
      {
        type: "p",
        text: "By selecting a range of comprehensive indicators, the organisation can build upon a better understanding of the effectiveness of its impact investment.",
      },
      {
        type: "p",
        text: "Ultimately, it can be understood that standardised frameworks such as the IRIS+ go beyond just standardising the metrics for impact investment, and rather provide in-depth guidelines for investors to assess their investments. It is important to note, however, that no single framework will be invariably appropriate across all sectors, and standardised frameworks are best employed with the understanding of one’s own requirements.",
      },
      {
        type: "p",
        text: "Such accommodations are what will truly make integrating frameworks smooth and effective for firms. As the realm of impact investment continues to grow, the reliability and flexibility of these standards is what will give a succinct translation of investments into impact.",
      },
    ],
  },
  {
    slug: "ed-tech-an-impact-finance-overview",
    number: "04",
    indexTitle: "Ed-Tech: An Impact Finance Overview",
    title: "Ed-Tech: An Impact Finance Overview",
    author: "Siddhanth Shayelesh",
    byline: ["Written by Siddhanth Shayelesh · Edited by Mrigank Mukherjee"],
    body: [
      {
        type: "p",
        text: "From as early as the 7th century CE, social and economic constructs have intersected to facilitate communally uplifting initiatives, with the Islamic institution of Waqf emerging as one of the earliest manifestations of organised social financing. Through charitable endowments, people donated assets towards the cause of building vital institutions such as schools and hospitals and to fund other social services. Here, the ‘Profit’ gained is spiritual and moralistic in nature. The Concept of Impact Finance enters the investment world from a similar ideology.",
      },
      {
        type: "p",
        text: "According to the Global Impact Investing Network (GIIN), impact investments are investments made with the intention to generate positive, measurable social and environmental impact alongside a financial return. Impact finance asserts that private capital can simultaneously generate measurable, positive social or environmental solutions alongside a competitive financial profit.",
      },
      {
        type: "p",
        text: "Today, according to the Global Impact Investing Network (GIIN), the global impact investing market was estimated at $1.571 trillion in assets under management in 2024, having grown at a compound annual growth rate of 21% since 2019. According to GIIN’s 2024 Impact Framework, the field can be broadly classified into eleven sectors, each distinct and populated by entrepreneurs and venture capitalists seeking to make the world a better place while earning a dime or two along the way.",
      },
      {
        type: "p",
        text: "One such sector is education and skilling, under which we have EdTech. In the context of impact investing, AECT defines educational technology as the ethical study and application of theory, research, and practices to improve learning, performance, and learner empowerment through the strategic design and management of learning experiences and resources. This approach shifts the focus from traditional profit-driven models to a more holistic evaluation that considers both financial and social returns. The growing interest in education as an investment avenue is reflected in the numbers. According to GIIN’s 2024 State of the Market report, impact assets allocated towards education grew at a compound annual growth rate of 28% between 2019 and 2024, making it one of the fastest-growing sectors within impact investing. India, in particular, has emerged as a promising market for EdTech, with the industry valued at approximately $3.63 billion in 2025 and projected to reach $33.31 billion by 2034.",
      },
      {
        type: "p",
        text: "By prioritising educational equity and the actual effectiveness of learning interventions, impact investing in EdTech aims to address longstanding disparities within the educational system and foster opportunities for underserved populations. The appeal of this model has not escaped investors. Speaking to Business Standard in October 2024, Deborah Quazzo, Managing Director of GSV Ventures, an investor in PhysicsWallah, explained that the firm believed in “increasing access, lowering costs, and improving learning outcomes.” Her comments highlight the rationale behind EdTech investment: the possibility of expanding the market for education while bringing down the cost of delivering it. Within this framework, financial returns from venture capital are intentionally intertwined with specific, independently audited social benefits. These benefits might include measurable increases in literacy rates, improved course completion rates, or higher rates of post-graduate employment. Rather than viewing financial success and social progress as separate outcomes, impact investors seek to align them, ensuring that the growth of EdTech companies is directly linked to tangible improvements in learners’ lives.",
      },
      {
        type: "p",
        text: "The recent growth of the EdTech Industry has been driven by increased digital penetration in countries with younger populations and, more recently, by the AI (artificial intelligence) boom. This is also boosted by the surging ideology that higher education at prestigious universities or institutions has direct pipelines to high-paying jobs and that EdTech companies offer increasing security in these positions.",
      },
      { type: "quote", text: "Social viability need not necessarily translate into commercial viability." },
      {
        type: "p",
        text: "Like any field, these new business stimuli are not equal for every company. While Artificial intelligence has led to the creation of many new creative business USP such as Gizmo, a UK-based start-up that uses AI to turn dry study notes into gamified micro-lessons, interactive quizzes, and active recall challenges, it has also led to the collapse of firms such as Chegg, an online education platform that shifted from textbook rentals to a paid subscription model offering on-demand homework help, step-by-step textbook solutions, and study tools to college and high school students, whose critical business was threatened by AI and unable to pivot according to market trends; the company lost around 99% of its market cap, falling close to the status of a penny stock.",
      },
      {
        type: "p",
        text: "The failure of certain companies unveil a probable fallacy that social viability need not necessarily translate into commercial viability, in fact it makes it all the more likely that the business is more prone to market risks as it has an additional factor apart from profit and survivability to look after.",
      },
      {
        type: "p",
        text: "While the promise of improving educational access or entering a burgeoning field may attract investors, the Darwinian theory of survival of the fittest still applies equally. Yet, this is precisely what makes EdTech such an interesting sector to follow, particularly in India, where expanding digital infrastructure, growing internet penetration and an increasing demand for affordable education offer immense potential. As technology continues to evolve, especially with the integration of artificial intelligence into learning, the possibilities for reaching previously underserved communities are only growing.",
      },
      {
        type: "p",
        text: "The future of EdTech will depend not simply on how many students these companies can reach or how much capital they can attract, but on whether they can translate that reach into meaningful educational progress while remaining financially sustainable. Eventually the success of even impact finance companies lies in making a difference while also managing to maintain astute business practices, capable of making sustainable long term differences.",
      },
    ],
  },
  {
    slug: "regenerative-tourism-aifc-x-heco",
    number: "05",
    indexTitle: "Regenerative Tourism: AIFC x HECO",
    title: "Building For The Future : Regenerative Tourism AIFC x HECO Collaboration",
    author: "Sanjna Nair",
    byline: ["Written by Sanjna Nair · Edited by Mrigank Mukherjee"],
    body: [
      {
        type: "p",
        text: "Over the last 3 months, the Advisory vertical of the Ashoka Impact Finance Club took on its first large-scale, long-horizon consulting engagement in collaboration with HECO (Himalayan Eco-Tourism), a Himalayan regenerative tourism venture, on a variety of topics from paid marketing strategy to investor-ready financial modelling. Led by two Project Directors and a team of three interns, this project became a defining experience for the team as the task in front of them had complex dimensions.",
      },
      { type: "h", text: "About HECO" },
      {
        type: "p",
        text: "HECO isn’t just a travel company. It combines tourism, community ownership and ecological regeneration, 3 things that don’t usually sit together in the industry. Specifically, “Ecological Regeneration” means they actively go beyond being sustainable (doing no harm) and work toward actively restoring the environment.",
      },
      {
        type: "list",
        intro: "It operates the 3 through a consortium of entities that handle different sides of the arm:",
        items: [
          "Himalayan Eco-Tourism: The commercial tour operator owned alongside 65 local cooperative shareholders that runs treks, homestays, etc. This arm runs a business-in-a-box model, an operating kit that lets local partners run tourism operations, which hands villages a readymade system instead of leaving them to start from scratch. It is essentially a franchise-like model.",
          "Himalayan Insight: The NGO wing that executes ground level eco-restoration",
          "Himalayan Ecocreation: The Women-led micro-enterprise producing natural goods",
        ],
      },
      {
        type: "p",
        text: "What’s interesting is that while it may seem like HECO’s Eco-tourism and Ecocreation arm are completely different, this is in fact not true.",
      },
      {
        type: "p",
        text: "They’re not just running a tourism business with restoration on the side, but actively tying both into a framework. A portion of profits from tourism are funneled directly into its Reforestation program. Travelers can also purchase carbon offsets tied to their trips emissions which pay local villages to plant and maintain native trees. When conservation rules restrict villagers’ incomes, tourism revenue and paid restoration work replace the lost income.",
      },
      {
        type: "p",
        text: "The team's mandate under the engagement was broad by design: marketing strategy, financial projections, a fundraising narrative, and a customizable pitch deck that can effectively evolve as the organisation grows and expands.",
      },
      { type: "h", text: "What the Team Built" },
      {
        type: "p",
        text: "Marketing cost analysis and paid media strategy. The team built out a full paid-acquisition strategy across YouTube, Facebook, Instagram, and Google Search, segmenting audiences by geography (UK/Europe vs. Indian metros), age, and travel intent. Each channel's plan was grounded in current 2026 industry benchmarks for CPC, CPM, CTR, and conversion rates, translated into realistic cost and reach projections against a working monthly budget and honest about where the numbers fell short of ideal thresholds, rather than brushing over the inconsistencies.",
      },
      {
        type: "p",
        text: "Investment and CAC modelling. A dedicated Excel-based marketing investment model was built to test multiple budget scenarios, incorporating CAC, LTV, and repeat-booking dynamics in INR terms. This wasn't a one-off spreadsheet and went through multiple review and correction cycles as assumptions were stress-tested, including reworking how diminishing returns on ad spend were modelled across tiers. A recommendation with justification was included and represented in a sensitivity analysis table to allow for efficient decision making.",
      },
      {
        type: "p",
        text: "Competitor and market analysis. The team researched HECO's positioning against the broader adventure, cultural, and sustainable tourism market like sizing the opportunity, understanding traveller segments (premium foreign travellers vs. Indian experiential travellers), and using that context to sanity-check HECO's own growth assumptions. We encouraged self reliance by pointing out brands and contemporaries that are fast growing and share the same market sector to be observed.",
      },
      { type: "quote", text: "HECO isn’t just a travel company." },
      {
        type: "p",
        text: "Financial modelling and forecasting. A full 5-year financial model was built out with templates and standardized formulas, projecting revenue, EBITDA, and PAT from HECO's FY26 base through FY31. The model isolated the impact of the proposed funding, by comparing a funded growth path against an unfunded organic one, to make the value of the raise tangible for investors, while clearly flagging which inputs (booking growth rates, cost ratios, marketing spend) were to be calculated by HECO and realised to be added to strengthen the document.",
      },
      {
        type: "p",
        text: "Investor pitch deck. All of the above fed into a pitch deck covering the problem, HECO's solution, its impact mechanism, market size, financial trajectory, and the investment ask itself, including the exit multiple, ownership stake, and projected investor returns. Reconciling numbers across earlier drafts and the final fundraising model was itself a significant piece of work, ensuring the deck told one consistent financial story and also did justice to the heart of the organisation.",
      },
      {
        type: "p",
        text: "Influencer marketing strategy. A separate, detailed breakdown was produced covering Indian and foreign influencer tiers, market rates, and collaboration models (gifted treks vs. paid partnerships), giving HECO a realistic and an ambitious budget scenario for both domestic and international campaigns.",
      },
      {
        type: "p",
        text: "Getting HECO's own house in order. Alongside the strategic deliverables, the team also worked through HECO's existing records and figures and organised scattered financial and operational information into a single, coherent, usable base that later modelling work could actually build on with expansion and recent accounts.",
      },
      { type: "h", text: "What Made This Project Different" },
      {
        type: "p",
        text: "This was the team’s first sustained, multi-month engagement, and its longest to date. It required the team to hold context across workstreams that fed into each other, since a change in the financial model rippled into the pitch deck, and a marketing assumption rippled into the CAC analysis. Coordinating that across a team for over three months, while managing a client relationship, was itself the learning curve. Building models so they stayed consistent with each other as the engagement evolved and meeting in the middle became essential to the process.",
      },
      { type: "h", text: "Looking Back" },
      {
        type: "p",
        text: "The HECO engagement pushed the team to operate less like a group producing isolated deliverables and more like a small consulting shop managing a live, multi-threaded client relationship by flagging assumptions to maintain transparency, reconciling numbers across documents, and revising models as new information came in. That discipline and strong communication between the team and the clients is the real output of this project, alongside the deliverables themselves: a stronger foundation for how AIFC Advisory runs its next long-term engagement.",
      },
    ],
  },
  {
    slug: "what-do-esg-ratings-actually-mean",
    number: "06",
    indexTitle: "What Do ESG Ratings Actually Mean?",
    title: "What do ESG ratings actually mean?",
    author: "Mrigank Mukherjee",
    byline: ["Written by Mrigank Mukherjee"],
    body: [
      {
        type: "p",
        text: "If a credit score shows an individual’s creditworthiness objectively, shouldn’t impact ratings define whether companies make an “impact”?",
      },
      {
        type: "p",
        text: "Let’s take 2 ESG ratings to test this hypothesis. Morgan Stanley Capital International’s (MSCI) ESG ratings measure “a company’s resilience to financially relevant, industry-specific sustainability risks and opportunities” (MSCI). Similarly, Morningstar’s Sustainalytics measures “a company’s exposure to industry-specific material ESG risks and its management of those risks” (Sustainalytics). Since both the scores claim to measure how responsibly a company operates, two agencies looking at the same company should theoretically have the same viewpoint on the company.",
      },
      {
        type: "p",
        text: "In practice, however, they don’t. A prime example of this is Adani Green Energy. Checking the company’s 2026 ratings, we find that MSCI rates the company at a “B” (Adani Green, Pg14), placing it in one of the highest risk categories, whereas Sustainalytics gives the company an 11.8 (Adani Green, Pg 4), placing it in its low risk category.",
      },
      {
        type: "p",
        text: "This isn’t just a problem with one company. MIT Sloan’s “Aggregate Confusion Project” found the correlation between six major ESG rating agencies to be just 0.61 on average (MIT Sloan). This, when compared to mainstream credit scores from Moody’s and S&P agree with each other roughly 92% of the time (MIT Sloan), starts to show the shortcomings in impact ratings across both institutions and industries. These differences sometimes just come down to different mandates and weights placed on factors. This isn’t even different from other ratings in the finance space, where some agencies will label companies as a “BUY” while others may rate them as a “SELL”.",
      },
      {
        type: "p",
        text: "The deeper issue here is that humans/investors tend to have black-and-white thinking, hoping to find whether a company is “ESG healthy” or “making an impact” through just one number. Investors in the future must understand that “Impact” cannot simply be measured by one number, just like a company’s financial health cannot be dictated by a single ratio. Future investors must understand that impact ratings are not verdicts, but are instead starting points. They shouldn’t be taken as a measure of success but must instead be dissected and examined to make decisions and judgment calls.",
      },
    ],
  },
];
