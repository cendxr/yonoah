// Everything the site says lives here, so copy edits never touch layout code.

export const NAME = 'Noah'
export const HANDLE = 'yonoah'
export const TAGLINE = 'living, learning, building.'
export const ABOUT =
  'Software developer with a passion for technology, the outdoors, and spending quality time with friends and family.'

export type Link = { label: string; handle: string; href: string }

export const LINKS: Link[] = [
  { label: 'X', handle: '@heyyonoah', href: 'https://x.com/heyyonoah' },
  { label: 'GitHub', handle: 'cendxr', href: 'https://github.com/cendxr' },
  { label: 'Discord', handle: '@yonoah', href: 'https://discord.com/users/1176441725716271129' },
]


export type Project = {
  name: string
  status: string
  summary: string
  role: string
  image: string
  imageDark?: string
  imageAlt: string
  link?: { label: string; href: string }
}

export const PROJECTS: Project[] = [
  {
    name: 'Collective',
    status: 'Live',
    summary:
      'Discord security and setup for communities: permissions, roles, channels and moderation, agreed with each server first.',
    role: 'Owner. Built the website and customer portal.',
    image: '/img/work/collective.webp',
    imageAlt: 'The Collective website home page',
    link: { label: 'collectivebot.xyz', href: 'https://collectivebot.xyz' },
  },
  {
    name: 'Keel',
    status: 'In development',
    summary: 'A Mac app that turns the notch into an island for music, AirPods and charging.',
    role: 'Product and website design.',
    image: '/img/work/keel.webp',
    imageDark: '/img/work/keel-dark.webp',
    imageAlt: 'The Keel website home page',
  },
  {
    name: 'Circlo',
    status: 'In development',
    summary: 'A community-first social platform for posts, stories and messages inside the communities you belong to.',
    role: 'Built the website and product.',
    image: '/img/work/circlo.webp',
    imageDark: '/img/work/circlo-dark.webp',
    imageAlt: 'Circlo, a community-first social platform',
  },
]
