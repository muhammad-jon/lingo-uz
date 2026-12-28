export const paths = {
  faqs: '/faqs',
  minimalStore: 'https://mui.com/store/items/minimal-dashboard/',
  signIn: '/sign-in',
  dashboard: {
    root: '/dashboard',
    course: (slug: string) => `/dashboard/courses/${slug}`,
    grammar: (slug: string) => `/dashboard/courses/${slug}/grammar`,
    day: (slug: string, day: string) => `/dashboard/courses/${slug}/${day}`,
  },
};
