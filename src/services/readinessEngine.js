/**
 * Calculates the overall Job Readiness Score based on user metrics.
 * 
 * Formula:
 * Readiness Score = (Skills * 0.3) + (Projects * 0.3) + (Practice * 0.2) + (Consistency * 0.2)
 * 
 * @param {Array} skills - Array of skill objects { progress: number }
 * @param {Object} metrics - Object containing { projects_completed, practice_hours, consistency_days }
 * @returns {number} Score between 0 and 100
 */
export const calculateReadinessScore = (skills, metrics) => {
  // Skills (30%) - Calculate average progress of all skills
  const avgSkillProgress = skills && skills.length > 0 
    ? skills.reduce((acc, skill) => acc + (skill.progress || 0), 0) / skills.length 
    : 0;
  const skillScore = (avgSkillProgress / 100) * 30;

  // Projects (30%) - Target 5 projects for max points
  const projectsCount = metrics?.projects_completed || metrics?.projectsCompleted || 0;
  const projectScore = Math.min((projectsCount / 5) * 30, 30);

  // Practice (20%) - Target 100 hours for max points
  const practiceHours = metrics?.practice_hours || metrics?.practiceHours || 0;
  const practiceScore = Math.min((practiceHours / 100) * 20, 20);

  // Consistency (20%) - Target 30 day streak for max points
  const consistencyDays = metrics?.consistency_days || metrics?.streakDays || 0;
  const consistencyScore = Math.min((consistencyDays / 30) * 20, 20);

  const totalScore = Math.round(skillScore + projectScore + practiceScore + consistencyScore);
  
  return totalScore;
};
