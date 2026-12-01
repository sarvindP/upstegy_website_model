import type { FaqItem } from "@/lib/site-config";

export const pageFaqs = {
  about: [
    {
      question: "Who leads Upstegy?",
      answer:
        "Upstegy is led by co-founders Dr. Siddique Sidheeqi and Abdul Basith. Both work directly on engagements. Their combined experience spans management research, consulting and building businesses in India and the Gulf, giving leadership teams access to both analytical expertise and practical experience of running a business.",
    },
    {
      question: "How does Upstegy turn recommendations into an action plan?",
      answer:
        "We review the financial, operating and customer information behind the decision, then speak with the people responsible for the business. The agreed recommendations are translated into actions with clear owners, measures and review dates. Depending on the engagement, the output may be a roadmap, financial model, dashboard or operating framework.",
    },
  ] satisfies readonly FaqItem[],

  services: [
    {
      question: "Which consulting service should I start with?",
      answer:
        "Start with the issue affecting the next decision. If you are choosing where to grow, start with business strategy. If margins or cash are tightening, start with finance strategy. If the same operating problems keep repeating, start with operations and management systems. An initial strategy call can help identify where the issues overlap.",
    },
    {
      question: "What will my team receive from an engagement?",
      answer:
        "Deliverables depend on the assignment and are agreed as part of the scope. They can include a prioritised action plan, financial projections, a management dashboard, an SOP framework, a sales playbook or an organisation design. Where relevant, the work also defines who owns each action and how progress will be reviewed.",
    },
    {
      question:
        "How does Upstegy work with our team during implementation?",
      answer:
        "Upstegy provides strategic direction, briefs the people responsible for agreed actions and reviews progress with management. Your internal team and appointed providers are responsible for carrying out the work. If you need Upstegy to deliver a specific implementation activity, that activity can be discussed and defined in a separate written scope.",
    },
    {
      question: "How is the scope of an engagement decided?",
      answer:
        "We start with the business decision or problem you want to address, then consider the information available, the teams involved and the support they need. This helps define the work, the expected deliverables and the level of ongoing review. A feasibility study and a multi-team operating review will naturally have different scopes.",
    },
  ] satisfies readonly FaqItem[],

  industries: [
    {
      question: "Which industries does Upstegy advise?",
      answer:
        "Upstegy’s advisory work spans sectors including education, consumer brands and food, and healthcare and wellness. The industry pages show how business questions such as expansion, profitability and management systems arise in each sector. If your business operates across multiple sectors, share the decision you are facing so we can assess the fit.",
    },
    {
      question: "How does industry context change the advice?",
      answer:
        "We look at the economics and operating conditions behind the decision. An education group opening a new campus needs to test enrolment and staffing assumptions. A consumer brand expanding online needs to model order value, fulfilment costs and repeat purchases. Those differences shape what we assess, what we measure and what we recommend.",
    },
  ] satisfies readonly FaqItem[],

  caseStudies: [
    {
      question: "What does each Upstegy case study show?",
      answer:
        "Each case study explains the client’s situation, the business decision or challenge and the work Upstegy contributed. Depending on what has been verified and approved for publication, it can also include the approach, deliverables and outcomes. Related service links help you understand which advisory work applies to a similar issue.",
    },
    {
      question: "How can I find a case study relevant to my business?",
      answer:
        "Start with the challenge you are trying to solve. Juza Foods is relevant if you are moving from manually handled orders to e-commerce. Amaala Global is relevant if you are formalising goals, reporting and workflows. IAME is relevant if you are reviewing operating systems across an education network.",
    },
  ] satisfies readonly FaqItem[],

  insights: [
    {
      question: "What topics are covered in Upstegy Insights?",
      answer:
        "Upstegy Insights publishes practical guidance for founders, owners and management teams on business strategy, finance, operations, family business, sales and leadership. Articles address decisions such as how to structure a monthly financial review, when to formalise SOPs and what to settle before the next generation takes over a family business.",
    },
  ] satisfies readonly FaqItem[],

  contact: [
    {
      question: "What should I include in my consulting enquiry?",
      answer:
        "Share your company name, sector, location and a short description of the issue, project or decision you want to discuss. If there is a deadline or a specific outcome in mind, include that too. This gives Upstegy enough context to identify the right next conversation and prepare for it.",
    },
    {
      question: "Can I speak with Upstegy if my company is outside Kerala?",
      answer:
        "Yes. Upstegy is based in Calicut and works with businesses across India and the GCC. Discussions and working sessions can take place online, with in-person arrangements depending on the engagement. Include your city and country in the enquiry so the team can suggest a suitable way to connect.",
    },
  ] satisfies readonly FaqItem[],

  bookStrategyCall: [
    {
      question: "Is the first strategy call complimentary?",
      answer:
        "Yes. The initial call is complimentary. Use it to explain what your business is facing, what you have already tried and what you need to decide. Upstegy will discuss whether an advisory engagement is relevant and outline the likely next step if there is a fit.",
    },
    {
      question: "What should I prepare before the call?",
      answer:
        "Have your company name, website if available, sector, location and a short summary of the matter you want to discuss. A specific decision gives the conversation a starting point. For example, you might want to evaluate a second location, understand declining margins or clarify responsibilities across your leadership team.",
    },
  ] satisfies readonly FaqItem[],
} as const;
