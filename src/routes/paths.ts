export const paths = {
  faqs: '/faqs',
  minimalStore: 'https://mui.com/store/items/minimal-dashboard/',
  signIn: '/sign-in',
  dashboard: {
    root: '/dashboard',
    results: '/dashboard/results',
    feedback: '/dashboard/feedback',
    course: (slug: string) => `/dashboard/courses/${slug}`,
    grammar: (slug: string) => `/dashboard/courses/${slug}/grammar`,
    words: (slug: string) => `/dashboard/courses/${slug}/words`,
    wordReview: (slug: string, mode: 'today' | 'hard' | 'all' | 'day', day?: string) =>
      `/dashboard/courses/${slug}/words?mode=${mode}${day ? `&day=${day}` : ''}`,
    achievements: (slug: string) => `/dashboard/courses/${slug}/achievements`,
    mistakes: (slug: string) => `/dashboard/courses/${slug}/mistakes`,
    day: (slug: string, day: string) => `/dashboard/courses/${slug}/${day}`,
  },
};
