/* ============================================================
   TOFFEETOWNS · content/badges.js
   8 joyful, kid-safe Commonwealth Achievement Badges grouped
   into 4 clean identity families:
     • Resident  • Story  • Mystery  • Community
   Badges are NEVER sold directly — earned purely by experience!
   ============================================================ */

export const BADGE_FAMILIES = [
  { id: 'all', label: 'All Badges', icon: '✦' },
  { id: 'resident', label: 'Resident', icon: '🏡' },
  { id: 'story', label: 'Story', icon: '🎭' },
  { id: 'mystery', label: 'Mystery', icon: '🔍' },
  { id: 'community', label: 'Community', icon: '🤝' },
];

export const TOWN_BADGES = [
  {
    id: 'welcome-citizen',
    family: 'resident',
    familyLabel: 'Resident',
    title: 'Welcome Citizen',
    icon: '🏡',
    color: '#16a34a',
    rule: 'Step into ToffeeTowns',
    desc: 'Awarded the moment you claim your cozy cottage.',
    check: () => true,
  },
  {
    id: 'curtain-raiser',
    family: 'story',
    familyLabel: 'Story',
    title: 'Curtain Raiser',
    icon: '🎭',
    color: '#db2777',
    rule: 'Finish 1 full episode',
    desc: 'Watched the velvet curtains close on your first Town Airwaves show!',
    check: (p) => (p.showsWatched?.length || 0) >= 1,
  },
  {
    id: 'harbour-regular',
    family: 'resident',
    familyLabel: 'Resident',
    title: 'Harbour Regular',
    icon: '⚓',
    color: '#0d9488',
    rule: 'Reach 300 All-Time LP',
    desc: 'The bakers and boat skippers already know your favourite tea!',
    check: (p) => (p.allTimeLp || 0) >= 300,
  },
  {
    id: 'canyon-listener',
    family: 'story',
    familyLabel: 'Story',
    title: 'Story Explorer',
    icon: '📻',
    color: '#d97706',
    rule: 'Reach 600 All-Time LP',
    desc: 'Tuned cleanly into stories across hills, bridges, and canyon rails.',
    check: (p) => (p.allTimeLp || 0) >= 600,
  },
  {
    id: 'sharp-observer',
    family: 'mystery',
    familyLabel: 'Mystery',
    title: 'Sharp Observer',
    icon: '🔍',
    color: '#2563eb',
    rule: 'Complete 1 Town Mystery',
    desc: 'Filed your very first Town Mystery case report inside your Study!',
    check: (p) => (p.mysteriesCompleted || 0) >= 1 || (p.allTimeLp || 0) >= 1200,
  },
  {
    id: 'daily-challenger',
    family: 'community',
    familyLabel: 'Community',
    title: 'Daily Contributor',
    icon: '⚡',
    color: '#f59e0b',
    rule: 'Earn 300+ LP today',
    desc: 'You matched or beat #10 Chef Bananaby’s daily pace!',
    check: (p) => (p.dailyLp || 0) >= 300,
  },
  {
    id: 'weekly-trailblazer',
    family: 'community',
    familyLabel: 'Community',
    title: 'Weekly Trailblazer',
    icon: '🌟',
    color: '#7c3aed',
    rule: 'Earn 1,500+ LP this week',
    desc: 'An unstoppable weekly streak across the Commonwealth!',
    check: (p) => (p.weeklyLp || 0) >= 1500,
  },
  {
    id: 'commonwealth-legend',
    family: 'mystery',
    familyLabel: 'Mystery',
    title: 'Town Legend',
    icon: '👑',
    color: '#eab308',
    rule: 'Reach 24,000 All-Time LP',
    desc: 'You officially broke into the Top 10 Hall of Town Leaders!',
    check: (p) => (p.allTimeLp || 0) >= 24000,
  },
];

export function evaluateBadges(progress) {
  return TOWN_BADGES.map((badge) => ({
    ...badge,
    earned: Boolean(badge.check(progress)),
  }));
}
