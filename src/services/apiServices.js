import axios from 'axios';
import {
  fallbackCodeforcesStats,
  fallbackLeetcodeStats,
} from '../data/portfolioData';

export const fetchCodeforcesStats = async (handle = 'Tej_Kalola_') => {
  try {
    const [userInfoRes, userRatingRes, userStatusRes] = await Promise.all([
      axios.get(`https://codeforces.com/api/user.info?handles=${handle}`, { timeout: 6000 }),
      axios.get(`https://codeforces.com/api/user.rating?handle=${handle}`, { timeout: 6000 }),
      axios.get(`https://codeforces.com/api/user.status?handle=${handle}`, { timeout: 8000 }),
    ]);

    if (userInfoRes.data?.status === 'OK' && userInfoRes.data.result?.length > 0) {
      const user = userInfoRes.data.result[0];
      const contests = userRatingRes.data?.status === 'OK' ? userRatingRes.data.result : [];
      const submissions = userStatusRes.data?.status === 'OK' ? userStatusRes.data.result : [];

      const solvedProblems = new Set(
        submissions
          .filter((s) => s.verdict === 'OK' && s.problem)
          .map((s) => `${s.problem.contestId}_${s.problem.index}`)
      );

      const recentContests = contests
        .slice(-5)
        .reverse()
        .map((c) => {
          const delta = c.newRating - c.oldRating;
          return {
            name: c.contestName,
            rank: c.rank,
            ratingChange: delta >= 0 ? `+${delta}` : `${delta}`,
            newRating: c.newRating,
          };
        });

      return {
        rating: user.rating ?? fallbackCodeforcesStats.rating,
        maxRating: user.maxRating ?? fallbackCodeforcesStats.maxRating,
        rank: user.rank ?? fallbackCodeforcesStats.rank,
        maxRank: user.maxRank ?? fallbackCodeforcesStats.maxRank,
        handle: user.handle ?? handle,
        contestsCount: contests.length || fallbackCodeforcesStats.contestsCount,
        problemsSolved: solvedProblems.size || fallbackCodeforcesStats.problemsSolved,
        recentContests:
          recentContests.length > 0
            ? recentContests
            : fallbackCodeforcesStats.recentContests,
        isLive: true,
      };
    }
  } catch {
    // Fall back silently to verified snapshot data
  }

  return { ...fallbackCodeforcesStats, isLive: false };
};

export const fetchLeetcodeStats = async (username = 'Tej_Kalola') => {
  // Primary: leetcode-api-faisalshohag
  try {
    const res = await axios.get(
      `https://leetcode-api-faisalshohag.vercel.app/${username}`,
      { timeout: 6000 }
    );
    if (res.data && typeof res.data.totalSolved === 'number') {
      return {
        totalSolved: res.data.totalSolved,
        easySolved: res.data.easySolved ?? fallbackLeetcodeStats.easySolved,
        mediumSolved: res.data.mediumSolved ?? fallbackLeetcodeStats.mediumSolved,
        hardSolved: res.data.hardSolved ?? fallbackLeetcodeStats.hardSolved,
        totalQuestions: res.data.totalQuestions ?? fallbackLeetcodeStats.totalQuestions,
        ranking: res.data.ranking ?? fallbackLeetcodeStats.ranking,
        handle: username,
        isLive: true,
      };
    }
  } catch {
    // Try secondary endpoint
  }

  // Secondary: alfa-leetcode-api
  try {
    const res = await axios.get(
      `https://alfa-leetcode-api.onrender.com/${username}/solved`,
      { timeout: 5000 }
    );
    if (res.data && typeof res.data.solvedProblem === 'number') {
      return {
        totalSolved: res.data.solvedProblem,
        easySolved: res.data.easySolved ?? fallbackLeetcodeStats.easySolved,
        mediumSolved: res.data.mediumSolved ?? fallbackLeetcodeStats.mediumSolved,
        hardSolved: res.data.hardSolved ?? fallbackLeetcodeStats.hardSolved,
        totalQuestions: fallbackLeetcodeStats.totalQuestions,
        ranking: fallbackLeetcodeStats.ranking,
        handle: username,
        isLive: true,
      };
    }
  } catch {
    // Fall back silently to verified snapshot data
  }

  return { ...fallbackLeetcodeStats, isLive: false };
};
