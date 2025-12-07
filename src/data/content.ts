export const siteConfig = {
	brand: 'terhorst.io',
	tagline: 'IT-Administrator & Network Consultant aus Rheine',
	email: 'niklas@terhorst.io',
	linkedin: 'https://www.linkedin.com/in/niklas-terhorst',
	location: 'Rheine · NRW · Deutschland',
};

export const heroContent = {
	title: 'IT-Administrator & Consultant',
	subtitle:
		'Netzwerke, IT-Infrastruktur und Cloud-Systeme für Unternehmen. Ich kümmere mich um Planung, Umsetzung und Automatisierung.',
	intro: 'Aus dem Münsterland, tätig vor Ort und Remote im DACH Raum.',
	ctaPrimary: {
		label: 'Projekt besprechen',
		href: 'mailto:niklas@terhorst.io?subject=Projektanfrage',
	},
	ctaSecondary: {
		label: 'LinkedIn Profil',
		href: siteConfig.linkedin,
	},
	expertise: [
		'Standortvernetzung & Richtfunk',
		'Unifi Networks (Gateway, Switching, WLAN, Protect, Access)',
		'Netzwerksicherheit & Firewall-Management (Unifi, Fortigate)',
		'IT-Administration (Active Directory, Azure, Office 365, Intune)',
		'Cloud Migration & Hybrid-Infrastrukturen',
		'Scripting & Automation (Ansible, PowerShell, Bash)',
	],
};

export const aboutContent = {
	intro:
		'Ich bin selbstständiger IT-Administrator und Consultant mit Fokus auf Unternehmensnetzwerke. Meine Stärke: Komplexe Infrastrukturen praktisch umsetzen – von der Planung bis zum produktiven Betrieb.',
	experienceHighlight: [
		'IT/OT-Systemadministrator bei Westfalen AG',
		'Cloud Consultant & Netzwerksicherheit bei Numera IT',
		'Systemintegrator im Technologie Zentrum Steinfurt',
	],
	languages: [
		{ label: 'Deutsch', level: 'Muttersprache' },
		{ label: 'Englisch', level: 'Verhandlungssicher' },
		{ label: 'Niederländisch', level: 'Grundkenntnisse' },
	],
	certifications: [
		'Ubiquiti Network Specialist',
		'Sophos Certified Architect',
		'Sophos Certified Engineer',
		'Cisco Certified Network Associate',
		'HTB Certified Penetration Testing Specialist',
	],
	skills: ['Linux-Server', 'Rechenzentren', 'Systemintegration'],
};

export const serviceContent = [
	{
		title: 'Netzwerkarchitektur & Standortvernetzung',
		description:
			'Mehrere Standorte verbinden, Redundanz aufbauen, Richtfunk einsetzen. Von der Planung bis zur Inbetriebnahme.',
		items: ['Standort-zu-Standort VPN & SD-WAN', 'Richtfunkstrecken & Glasfaser', 'Netzwerk-Dokumentation'],
	},
	{
		title: 'Netzwerksicherheit',
		description:
			'Firewalls konfigurieren, Netzwerke segmentieren, Schwachstellen finden. Sicherheit, die im Alltag funktioniert.',
		items: ['Firewall-Konfiguration (Unifi, Fortigate)', 'VLAN-Segmentierung', 'Penetrationstests & Security-Audits'],
	},
	{
		title: 'Unifi Networks Portfolio',
		description:
			'Das komplette Unifi-Portfolio: Gateway, Switches, Access Points, Protect und Access. Installation und Verwaltung.',
		items: ['Unifi Gateway & Switching', 'WLAN-Planung & Heatmaps', 'Unifi Protect & Access'],
	},
	{
		title: 'IT-Administration & Systemverwaltung',
		description:
			'Windows-Server, Active Directory, Benutzerverwaltung und Microsoft 365. Die Basis für produktives Arbeiten.',
		items: ['Active Directory & Gruppenrichtlinien', 'Azure AD & Intune Geräteverwaltung', 'Office 365 Administration', 'Virtualisierung & Backup-Strategien'],
	},
	{
		title: 'Cloud Migration & Automation',
		description:
			'Infrastruktur in die Cloud migrieren – kostengünstig und passend für KMUs. Wiederkehrende Aufgaben automatisieren.',
		items: ['Cloud-Migration (Hetzner, Azure, AWS)', 'Private Cloud & Hybrid-Lösungen', 'Infrastruktur-Automation (Ansible, Terraform)', 'Scripting (PowerShell, Bash, Python)'],
	},
	{
		title: 'Managed Hosting',
		description:
			'Server nach Bedarf bereitstellen und betreiben. Ich kümmere mich um Monitoring, Updates und Wartung.',
		items: ['Root- & VPS-Server (Hetzner, OVH)', 'Monitoring & Alerting', 'Software-Installation & Updates', 'Backup & Disaster Recovery'],
	},
];

export const experienceTimeline = [
	{
		role: 'IT/OT-Systemadministrator',
		company: 'Westfalen AG',
		period: '03/2025 – heute',
		location: 'Hörstel · NRW',
		details: ['OT-Netzwerke & kritische Infrastruktur', 'Standortvernetzung & Monitoring'],
	},
	{
		role: 'Cloud Consultant & Netzwerksicherheitsadministrator',
		company: 'Numera IT',
		period: '2019 – heute',
		location: 'Münster · NRW',
		details: ['Cloud-Migration & Hybrid-Setups', 'Firewall-Management & Security-Projekte'],
	},
	{
		role: 'Systemintegrator',
		company: 'Technologie Zentrum Steinfurt',
		period: '2018 – 2019',
		location: 'Steinfurt · NRW',
		details: ['Netzwerk-Rollouts für Startups', 'Server- & Storage-Infrastruktur'],
	},
	{
		role: '2nd Level Support',
		company: 'ZAP-Hosting GmbH & Co. KG',
		period: '2015 – 2017',
		location: 'Münster · NRW',
		details: ['Dedicated Server Support', 'Performance-Optimierung & Troubleshooting'],
	},
];

export const processContent = [
	{
		title: 'Analyse',
		description:
			'Ich schaue mir Ihr bestehendes Netzwerk an, identifiziere Schwachstellen und Optimierungspotenzial.',
	},
	{
		title: 'Konzept & Umsetzung',
		description:
			'Auf Basis der Analyse erstelle ich ein Konzept und setze es um – remote oder vor Ort bei Ihnen.',
	},
	{
		title: 'Dokumentation & Support',
		description:
			'Alles wird dokumentiert. Bei Bedarf unterstütze ich Sie auch nach Abschluss des Projekts.',
	},
];

export const contactContent = {
	intro: 'Sie haben ein Netzwerk-Projekt? Schreiben Sie mir und wir finden eine Lösung.',
	cta: 'Nachricht schreiben',
	email: siteConfig.email,
	links: [
		{ label: 'LinkedIn', href: siteConfig.linkedin },
		{ label: 'Portfolio', href: 'https://terhorst.io' },
	],
};

