import { portfolioData } from '../data';

/**
 * Pure rule-based keyword matcher powered strictly by portfolioData.
 * No API key or backend required.
 */
export function getBotReply(rawInput) {
  const input = (rawInput || '').toLowerCase().trim();
  const {
    profile,
    whatIDo,
    otherSkills,
    experience,
    education,
    certificate,
    projects,
  } = portfolioData;

  if (!input) {
    return {
      text: 'Try asking about skills, experience, projects, education, location, or contact details.',
      showWhatsapp: false,
    };
  }

  // Greeting
  if (/^(hi|hello|hey|namaste|good morning|good afternoon|good evening)\b/.test(input)) {
    return {
      text: `Hello! I can share details about ${profile.name}'s skills, experience, projects, education, location, and contact info. What would you like to know?`,
      showWhatsapp: false,
    };
  }

  // Specific projects
  if (input.includes('tasknest') || input.includes('task nest')) {
    const p = projects.find((item) => item.title.toLowerCase().includes('tasknest'));
    return {
      text: `${p.title}: ${p.description} Stack: ${p.stack.join(', ')}. GitHub: ${p.github}`,
      showWhatsapp: false,
    };
  }
  if (input.includes('beej')) {
    const p = projects.find((item) => item.title.toLowerCase().includes('beej'));
    return {
      text: `${p.title} (${p.status}): ${p.description} Stack: ${p.stack.join(', ')}.`,
      showWhatsapp: false,
    };
  }
  if (input.includes('rent')) {
    const p = projects.find((item) => item.title.toLowerCase().includes('rent'));
    return {
      text: `${p.title}: ${p.description} Built with ${p.stack.join(', ')}. GitHub: ${p.github}`,
      showWhatsapp: false,
    };
  }
  if (input.includes('shopease') || input.includes('shop ease')) {
    const p = projects.find((item) => item.title.toLowerCase().includes('shopease'));
    return {
      text: `${p.title}: ${p.description} GitHub: ${p.github}`,
      showWhatsapp: false,
    };
  }
  if (input.includes('hotel')) {
    const p = projects.find((item) => item.title.toLowerCase().includes('hotel'));
    return {
      text: `${p.title}: ${p.description} Built with ${p.stack.join(', ')}.`,
      showWhatsapp: false,
    };
  }
  if (input.includes('sked')) {
    const p = projects.find((item) => item.title.toLowerCase().includes('sked'));
    return {
      text: `${p.title}: ${p.description} Created in ${p.stack.join(', ')}.`,
      showWhatsapp: false,
    };
  }
  if (input.includes('online education') || input.includes('education website')) {
    const p = projects.find((item) => item.title.toLowerCase().includes('online education'));
    return {
      text: `${p.title}: ${p.description} Built with ${p.stack.join(', ')}.`,
      showWhatsapp: false,
    };
  }

  // Contact / Resume / Socials
  if (
    /(contact|email|mail|phone|call|number|mobile|reach|whatsapp|linkedin|resume|cv)/.test(
      input
    )
  ) {
    return {
      text: `You can reach ${profile.name} at:\n• Email: ${profile.email}\n• Phone: ${profile.phones.join(', ')}\n• LinkedIn: ${profile.linkedin}\n• GitHub: ${profile.github}\n• Resume: Click "Download Resume" on this page.`,
      showWhatsapp: true,
    };
  }

  // Location / Availability / Freelance / Relocation
  if (
    /(location|where|city|indore|relocat|open to work|available|avail|freelance|hire|india)/.test(
      input
    )
  ) {
    return {
      text: `${profile.name} is based in ${profile.location}. Status: ${profile.badge}.`,
      showWhatsapp: true,
    };
  }

  // Specific companies
  if (input.includes('kiaan')) {
    const exp = experience[0];
    return {
      text: `${exp.role} at ${exp.company} (${exp.period}): ${exp.points.join('; ')}.`,
      showWhatsapp: false,
    };
  }
  if (input.includes('clump') || input.includes('mufo') || input.includes('produlink')) {
    const exp = experience[1];
    return {
      text: `${exp.role} at ${exp.company} (${exp.period}): ${exp.points.join('; ')}.`,
      showWhatsapp: false,
    };
  }

  // Experience / Work
  if (/(experience|exp\b|work|intern|company|job|career|history)/.test(input)) {
    const lines = experience.map(
      (exp) => `• ${exp.role}, ${exp.company} (${exp.period}): ${exp.points.join('; ')}.`
    );
    return {
      text: `${profile.name}'s experience:\n${lines.join('\n')}`,
      showWhatsapp: false,
    };
  }

  // Projects list
  if (/(project|portfolio|build|built|github|app|website|repo)/.test(input)) {
    const lines = projects.map((p) => {
      const statusText = p.status ? ` (${p.status})` : '';
      return `• ${p.title}${statusText} [${p.category}] — ${p.stack.join(', ')}`;
    });
    return {
      text: `Projects:\n${lines.join('\n')}\nGitHub: ${profile.github}`,
      showWhatsapp: false,
    };
  }

  // Education / Certificate
  if (
    /(education|degree|college|b\.?tech|study|sagar|bhopal|certif|ramasoft|course|core java)/.test(
      input
    )
  ) {
    return {
      text: `Education: ${education.degree}, ${education.institution} (${education.period}).\nCertificate: ${certificate.title}, ${certificate.issuer}.`,
      showWhatsapp: false,
    };
  }

  // Skills / Tech stack
  if (
    /(skill|tech|stack|mern|frontend|backend|database|design|ui|react|node|express|mongo|mysql|html|css|tailwind|socket|jwt|javascript|figma|canva|java|python|git|postman|ai|copilot|codex|chatgpt|gemini|antigravity|tools)/.test(
      input
    )
  ) {
    const core = whatIDo.map((item) => `• ${item.title}: ${item.skills.join(', ')}`);
    return {
      text: `Core skills:\n${core.join('\n')}\n\nOther skills: ${otherSkills.join(', ')}.`,
      showWhatsapp: false,
    };
  }

  // About / Who
  if (/(who|about|name|himanshu|intro|summary|profile)/.test(input)) {
    return {
      text: `${profile.name} — ${profile.title}. ${profile.badge}.`,
      showWhatsapp: false,
    };
  }

  // Fallback for unknown questions
  return {
    text: "I don't have that information here. Please message Himanshu directly on WhatsApp and he will be happy to reply.",
    showWhatsapp: true,
  };
}
