export interface XquikTweet {
  id: string;
  text?: string;
  created?: number;
  created_at?: string;
  favorite_count?: number;
  like_count?: number;
  quote_count?: number;
  reply_count?: number;
  retweet_count?: number;
  view_count?: number;
  views?: number;
}

export interface XquikTweetSearchResponse {
  tweets: XquikTweet[];
}

export interface XquikDashboardMetrics {
  engagementRate: number;
  totalEngagements: number;
  totalViews: number;
  tweetCount: number;
}

function toNumber(value: unknown): number {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string") return Number.parseInt(value, 10) || 0;
  return 0;
}

function tweetViews(tweet: XquikTweet): number {
  return toNumber(tweet.view_count ?? tweet.views);
}

function tweetEngagements(tweet: XquikTweet): number {
  return (
    toNumber(tweet.like_count ?? tweet.favorite_count) +
    toNumber(tweet.reply_count) +
    toNumber(tweet.retweet_count) +
    toNumber(tweet.quote_count)
  );
}

export function buildXquikDashboardMetrics(
  response: XquikTweetSearchResponse
): XquikDashboardMetrics {
  const totals = response.tweets.reduce(
    (acc, tweet) => {
      const engagements = tweetEngagements(tweet);
      return {
        totalEngagements: acc.totalEngagements + engagements,
        totalViews: acc.totalViews + tweetViews(tweet),
      };
    },
    { totalEngagements: 0, totalViews: 0 }
  );

  return {
    ...totals,
    tweetCount: response.tweets.length,
    engagementRate:
      totals.totalViews > 0
        ? Number(((totals.totalEngagements / totals.totalViews) * 100).toFixed(1))
        : 0,
  };
}

export const sampleXquikMetrics = buildXquikDashboardMetrics({
  tweets: [
    {
      id: "xquik-demo-1",
      favorite_count: 820,
      quote_count: 34,
      reply_count: 96,
      retweet_count: 210,
      view_count: 18400,
    },
    {
      id: "xquik-demo-2",
      favorite_count: 640,
      quote_count: 22,
      reply_count: 71,
      retweet_count: 168,
      view_count: 15100,
    },
  ],
});
