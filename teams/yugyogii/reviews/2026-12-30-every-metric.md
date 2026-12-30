# Every number the platforms offer, and what we do with it (written 30 Dec 2026)

Sid, 30 Dec: "Measure every parameter to ensure we don't miss on any of them." Read from the official reference pages of YouTube (Analytics, Reporting and Data API) and Meta (Page, post, video, Instagram media and account), then **each name was asked once for our own accounts**.
Read-only, free, no new permission or key. The numbers refresh daily: YouTube with `analytics.yml`, Instagram and Facebook with `yugyogii-meta-insights.yml`. Lifetime numbers unless a period is given.

## 1. The count

| Platform | Named numbers on offer | Collected before 30 Dec | Collected now | Asked, refused or empty | Retired by the platform |
|---|---|---|---|---|---|
| YouTube | 56 | 15 | **29** | 20 | 7 |
| Facebook | 232 | 10 | **91** | 51 | 90 |
| Instagram | 50 | 18 | **30** | 11 | 9 |
| **All** | 338 | 43 | **150** | 82 | 106 |

"Offered" counts a name once per place it is asked (a Facebook reel is asked both as a video and as a post, so some numbers appear twice). Nothing that answers with data is left out; two YouTube click rates are only divisions of numbers we keep.
**Also new:** before, details came for the newest 10 to 15 posts per platform; now for every public video, reel and post.

## 2. YouTube

| API names | What it is | State | Today, or the reason |
|---|---|---|---|
| views, engagedViews | Views, and views where the person stayed | collected before | 18,972 and 12,066 all time |
| estimatedMinutesWatched, averageViewDuration, averageViewPercentage | Watch time, average time, average % watched | collected before | 13,385 min; 28 days: 58 s, 65% |
| likes, comments, shares, subscribersGained, subscribersLost | Likes, comments, shares, subscribers won and lost | collected before | 682, 43, 53, +65, -13 all time |
| viewerPercentage | Age and gender | collected before | see the baseline, section 1 |
| audienceWatchRatio, relativeRetentionPerformance | Drop-off curve, and how it ranks against videos of the same length | collected before | was top 15 videos at 20 points; now every public video at 100 points |
| startedWatching, stoppedWatching, totalSegmentImpressions | Per point of the curve: how many started, stopped, were there | added now | in the retention file |
| redViews, estimatedRedMinutesWatched | Views and minutes from YouTube Premium members | added now | 620 views, 847 min all time |
| dislikes | Dislikes | added now | 3 all time |
| videosAddedToPlaylists, videosRemovedFromPlaylists | Saves to a playlist | added now | 43 added, 4 removed |
| cardImpressions, cardClicks, cardTeaserImpressions, cardTeaserClicks | Cards | added now | 0: we use none, and Shorts can't show them |
| cardClickRate, cardTeaserClickRate | Card click rates | asked, refused or empty | always the two numbers above divided, so not stored |
| averageConcurrentViewers, peakConcurrentViewers | Live viewers | asked, refused or empty | we never went live; query not supported for this channel |
| membershipsCancellationSurveyResponses | Why paying members left | asked, refused or empty | no memberships on this channel; answers 0 |
| averageTimeInPlaylist, playlistAverageViewDuration, playlistEstimatedMinutesWatched, playlistSaves, playlistStarts, playlistViews, viewsPerPlaylistStart | Playlist numbers | asked, refused or empty | empty: nobody started our one playlist. Asked daily through the playlist report from now on |
| estimatedRevenue, estimatedAdRevenue, estimatedRedPartnerRevenue, grossRevenue, cpm, adImpressions, monetizedPlaybacks, playbackBasedCpm | Money: revenue, RPM and CPM parts, ads | asked, refused or empty | "Insufficient permission". Needs the monetary read permission, and the channel isn't monetized, so it would answer 0 |
| annotationImpressions, annotationClickableImpressions, annotationClicks, annotationClickThroughRate, annotationClosableImpressions, annotationCloses, annotationCloseRate | Annotations | retired by the platform | YouTube removed annotations in 2019; answers 0 |
| video_thumbnail_impressions, video_thumbnail_impressions_ctr | Covers shown and clicked (Reporting API) | collected before | 4,096 shown in 28 days, 3.3% clicked; on TV 11% |
| end_screen_element_impressions, end_screen_element_clicks | End screens (Reporting API) | added now | asked daily since 30 Dec, first file in about 2 days; will be 0, Shorts have none |

**Breakdowns.** Before: country, city, device, system, content type, subscribed or not, traffic source, search words, outside sites, sharing app, age and gender (also by country, subscriber, content type), day, curve at 20 points for the top 15.
**Added now:** where it played (Shorts feed 8,522 of 8,630 views in 28 days), which YouTube app, which video ours was suggested beside, home and subscription feeds (YouTube puts both under "browse"; home 106 views), channel pages, other YouTube pages, hashtag pages and sound pages (both empty). For **every** public video, not only the top 15: age and gender, traffic, device, subscribed, country, city, sharing app, views per day, all totals.
**Refused or empty:** Indian states (`province` is US only), US TV regions, playlists, detail inside the Shorts feed, notifications, remixes, ads ("query is not supported"), curve for subscribers only (too few), live position. `uniques` is named in YouTube's text but the API says "unknown identifier".
**Reporting API:** 20 daily report types. 2 collected before (covers), 6 now (plus subtitles, end screens, cards, playlist; YouTube accepted all four on 30 Dec, first files about 1 January). The other 14 repeat numbers the first API already gives, or are empty here (states, old annotations).
**Data API** (titles, tags, length, language, public counters, playlists): collected before. The file for the channel audit and the caption list need extra permissions; they hold settings, not viewer numbers, so not worth it.

## 3. Facebook

### Reels (video numbers)
| API names | What it is | State | Today, or the reason |
|---|---|---|---|
| fb_reels_total_plays, blue_reels_play_count | All plays, first plays, replays | collected before | typical reel 125 plays; Shani Margi 16,708, of them 2,199 replays |
| fb_reels_replay_count | All plays, first plays, replays | added now | typical reel 125 plays; Shani Margi 16,708, of them 2,199 replays |
| post_video_avg_time_watched | Average and total time watched | collected before | Shani Margi 14.7 s, 3,561 min |
| post_video_view_time | Average and total time watched | added now | Shani Margi 14.7 s, 3,561 min |
| post_video_followers | Followers a reel won | collected before | 127 of 130 from Shani Margi |
| post_video_likes_by_reaction_type | Reactions by type; comments and shares | added now | Shani Margi 470, 9, 15 |
| post_video_social_actions | Reactions by type; comments and shares | collected before | Shani Margi 470, 9, 15 |
| post_video_retention_graph | Drop-off curve, 41 points | added now | 49 of 53 videos have one |
| total_video_ad_break_ad_cpm, total_video_ad_break_ad_impressions, total_video_ad_break_earnings, creator_monetization_qualified_views | Ad breaks and paid views | asked, refused or empty | only for Pages that earn; ours doesn't |
| post_impressions_unique, total_video_views_unique, total_video_views_organic_unique, total_video_views_paid_unique, total_video_impressions, total_video_impressions_unique, total_video_impressions_paid_unique, total_video_impressions_paid, total_video_impressions_organic_unique, total_video_impressions_organic, total_video_impressions_viral_unique, total_video_impressions_viral, total_video_impressions_fan_unique, total_video_impressions_fan, total_video_impressions_fan_paid_unique, total_video_impressions_fan_paid, total_video_views_by_country_id, total_video_views_by_age_bucket_and_gender, total_video_views_gender_male, total_video_views_gender_female, total_video_views_live_clicked_to_play, total_video_views_gender_male_live, total_video_views_live_autoplayed, total_video_views_gender_female_live, has_total_video_views_by_publisher_platform_type | Old names: impressions, unique views, 10-second views, Page fans and their places, and similar | retired by the platform | "must be a valid insights metric": Meta removed the name. The new view counts replace most of them |
| total_video_views, total_video_views_autoplayed, total_video_views_clicked_to_play, total_video_views_organic, total_video_views_paid, total_video_views_sound_on, total_video_complete_views, total_video_complete_views_unique, total_video_complete_views_auto_played, total_video_complete_views_clicked_to_play, total_video_complete_views_organic, total_video_complete_views_organic_unique, total_video_complete_views_paid, total_video_complete_views_paid_unique, total_video_10s_views, total_video_10s_views_unique, total_video_10s_views_auto_played, total_video_10s_views_clicked_to_play, total_video_10s_views_organic, total_video_10s_views_paid, total_video_10s_views_sound_on, total_video_15s_views, total_video_60s_excludes_shorter_views, total_video_retention_graph, total_video_retention_graph_autoplayed, total_video_retention_graph_clicked_to_play, total_video_avg_time_watched, total_video_view_total_time, total_video_view_total_time_organic, total_video_view_total_time_paid, total_video_stories_by_action_type, total_video_reactions_by_type_total, total_video_view_time_by_age_bucket_and_gender, total_video_view_time_by_region_id, total_video_views_by_distribution_type, total_video_view_time_by_distribution_type, total_video_view_total_time_live, total_video_views_live, total_video_30s_views | The video-level copies | asked, refused or empty | answer without data for reels; the same numbers come from the post, below |

### Posts (the same reels, asked as posts)
| API names | What it is | State | Today, or the reason |
|---|---|---|---|
| post_video_view_time_by_age_bucket_and_gender | **Viewer age and gender**, by time watched | added now | first time we have it: 45+ is 32%, 55+ 13%, women 39% on Shani Margi. Given for 3 reels; Meta hides it under about 100 real views |
| post_video_view_time_by_region_id, post_video_view_time_by_country_id | **Indian state**, country | added now | West Bengal, Maharashtra, Uttar Pradesh lead |
| post_video_retention_graph, post_video_retention_graph_autoplayed, post_video_retention_graph_clicked_to_play | Drop-off curve | added now | see the drop-point file |
| post_video_views, post_video_views_15s, post_video_views_60s_excludes_shorter, post_video_complete_views_30s_organic, post_video_complete_views_30s_unique, post_video_complete_views_30s_autoplayed, post_video_complete_views_30s_clicked_to_play, post_video_complete_views_organic, post_video_complete_views_organic_unique | Views of 3 s, 15 s, 30 s, 60 s, and nearly to the end | added now | Shani Margi 7,264, 3,984, 3,140, 0, 602 |
| post_video_views_sound_on | **Sound on** | added now | 7,170 of 7,264: nearly everybody listens |
| post_video_views_autoplayed, post_video_views_clicked_to_play | Started by itself or tapped | added now | 7,230 and 34 |
| post_media_view, post_total_media_view_unique | All views, and people reached | added now | 16,708 by 14,592 people |
| post_video_avg_time_watched, post_video_view_time, post_video_view_time_organic, post_video_length | Time watched | added now | as above |
| post_clicks, post_clicks_by_type, post_activity_by_action_type, post_activity_by_action_type_unique, post_video_social_actions_count_unique | Clicks, comments, shares, likes | added now | 78 clicks, 15 shares |
| post_reactions_by_type_total, post_reactions_like_total, post_reactions_love_total, post_reactions_wow_total, post_reactions_haha_total, post_reactions_sorry_total, post_reactions_anger_total | Reactions by type | added now | 461 likes, 9 loves |
| post_video_views_by_distribution_type, post_video_view_time_by_distribution_type | Own Page or shared by another | added now | all from our own Page |
| post_video_views_paid, post_video_views_organic, post_video_views_live, post_video_complete_views_30s_paid, post_video_complete_views_paid, post_video_complete_views_paid_unique | Paid, unpaid, live | added now | paid and live are 0 |
| content_monetization_earnings, monetization_approximate_earnings | Earnings | added now | 0 |
| post_impressions, post_impressions_unique, post_impressions_paid, post_impressions_paid_unique, post_impressions_fan, post_impressions_fan_unique, post_impressions_organic, post_impressions_organic_unique, post_impressions_viral, post_impressions_viral_unique, post_impressions_nonviral, post_impressions_nonviral_unique, post_video_views_organic_unique, post_video_views_paid_unique, post_video_views_unique, post_video_views_10s, post_video_views_10s_unique, post_video_views_10s_autoplayed, post_video_views_10s_clicked_to_play, post_video_views_10s_organic, post_video_views_10s_paid, post_video_views_10s_sound_on, post_video_live_current_viewers, post_video_15s_to_60s_excludes_shorter_views_rate, post_video_views_by_live_status | Old names: impressions, unique views, 10-second views, Page fans and their places, and similar | retired by the platform | "must be a valid insights metric": Meta removed the name. The new view counts replace most of them |
| post_video_ad_break_ad_impressions, post_video_ad_break_earnings, post_video_ad_break_ad_cpm, creator_monetization_qualified_views | Ad breaks and paid views | asked, refused or empty | only for Pages that earn; ours doesn't |

### Page
| API names | What it is | State | Today, or the reason |
|---|---|---|---|
| page_post_engagements, page_video_views, page_follows, page_daily_follows_unique, page_media_view | Page totals by day | collected before | 7 days: 1,740 views, 326 of 3 s or more, 141 followers |
| page_total_media_view_unique, page_views_total | People reached; visits to the Page itself | added now | 1,664 people, 6 visits |
| page_daily_follows, page_daily_unfollows_unique, page_fan_adds_by_paid_non_paid_unique, page_lifetime_engaged_followers_unique | Follows and unfollows | added now | 1 and 0 in 7 days |
| page_video_view_time, page_video_repeat_views, page_video_complete_views_30s, page_video_complete_views_30s_unique, page_video_complete_views_30s_repeat_views, page_video_complete_views_30s_autoplayed, page_video_complete_views_30s_click_to_play, page_video_complete_views_30s_organic, page_video_complete_views_30s_paid | Time watched, repeats, 30 s views | added now | 103 min, 49 views of 30 s |
| page_video_views_autoplayed, page_video_views_click_to_play, page_video_views_by_uploaded_hosted, page_video_views_by_paid_non_paid, page_video_views_organic, page_video_views_paid | How views started; paid or not | added now | 325 by themselves, 1 tapped, 0 paid |
| page_total_actions, page_actions_post_reactions_total, page_actions_post_reactions_like_total, page_actions_post_reactions_love_total, page_actions_post_reactions_wow_total, page_actions_post_reactions_haha_total, page_actions_post_reactions_sorry_total, page_actions_post_reactions_anger_total | Button taps, reactions | added now | 0 in 7 days by Meta's Page count (it is slower than the reels' own) |
| content_monetization_earnings, monetization_approximate_earnings | Earnings | added now | 0 |
| page_tab_views_login_top_unique, page_tab_views_login_top, page_tab_views_logout_top, page_impressions, page_impressions_unique, page_impressions_paid, page_impressions_paid_unique, page_impressions_viral, page_impressions_viral_unique, page_impressions_nonviral, page_impressions_nonviral_unique, page_posts_impressions, page_posts_impressions_unique, page_posts_impressions_paid, page_posts_impressions_paid_unique, page_posts_impressions_organic_unique, page_posts_served_impressions_organic_unique, page_posts_impressions_viral, page_posts_impressions_viral_unique, page_posts_impressions_nonviral, page_posts_impressions_nonviral_unique, page_fans, page_fans_locale, page_fans_city, page_fans_country, page_fan_adds, page_fan_adds_unique, page_fan_removes, page_fan_removes_unique, page_video_views_unique, page_video_views_10s, page_video_views_10s_paid, page_video_views_10s_organic, page_video_views_10s_autoplayed, page_video_views_10s_click_to_play, page_video_views_10s_unique, page_video_views_10s_repeat, page_uploaded_3s_to_15s_views_rate, page_uploaded_views_15s_count, page_uploaded_views_60s_excludes_shorter_unique_count_by_is_60s_returning_viewer | Old names: impressions, unique views, 10-second views, Page fans and their places, and similar | retired by the platform | "must be a valid insights metric": Meta removed the name. The new view counts replace most of them |
| page_daily_video_ad_break_ad_impressions_by_crosspost_status, page_daily_video_ad_break_cpm_by_crosspost_status, page_daily_video_ad_break_earnings_by_crosspost_status, creator_monetization_qualified_views | Ad breaks and paid views | asked, refused or empty | only for Pages that earn; ours doesn't |

## 4. Instagram

### Reels and posts
| API names | What it is | State | Today, or the reason |
|---|---|---|---|
| views, reach, likes, comments, saved, shares, total_interactions, ig_reels_avg_watch_time, ig_reels_video_view_total_time | Views, people, likes, comments, saves, shares, time watched | collected before | typical reel 157 views; was the newest 15 posts, now all 52 that answer (the three from 2024 don't) |
| reels_skip_rate | **Skip rate: left in the first 3 seconds** | added now | 29% (best) to 64%; recipe reels 36 to 46% |
| reposts | Reposts | added now | 6 on all reels |
| total_views, total_likes, total_comments | Instagram and the Facebook copy added together | added now | Shani Margi: 1,285 on Instagram, 17,993 together |
| follows, profile_visits, profile_activity | Follows and profile visits from a picture post | added now | only for feed posts, not reels |
| clips_replays_count, ig_reels_aggregated_all_plays_count, plays, video_views | Old names: impressions, unique views, 10-second views, Page fans and their places, and similar | retired by the platform | "must be a valid insights metric": Meta removed the name. The new view counts replace most of them |
| crossposted_views, facebook_views, impressions, navigation, replies | Not offered for this kind of post | asked, refused or empty | Meta: "does not support" |

### Account
| API names | What it is | State | Today, or the reason |
|---|---|---|---|
| views, reach, accounts_engaged, total_interactions, likes, comments, shares, saves, profile_views | Account totals, also split by follower or not and by format | collected before | 7 days: 3,178 people, 5 or fewer of them followers |
| reposts, replies, website_clicks, profile_links_taps | Reposts, story replies, link taps | added now | 2, 0, 0, 0 |
| follower_demographics, engaged_audience_demographics, reached_audience_demographics | Age, gender, city, country | asked, refused or empty | empty: Meta needs 100 people; we have 6 followers. Asked daily, so it appears by itself |
| follower_count, follows_and_unfollows, online_followers | Followers by day, follows and unfollows, hours followers are online | asked, refused or empty | empty under 100 followers. Asked daily |
| impressions, email_contacts, phone_call_clicks, text_message_clicks, get_directions_clicks | Old names: impressions, unique views, 10-second views, Page fans and their places, and similar | retired by the platform | "must be a valid insights metric": Meta removed the name. The new view counts replace most of them |

## 5. Only in the app: YouTube Studio, Instagram, Facebook

No API gives these. Sid can ask YouTube Studio's assistant, as on 30 December.

| Number | What it tells | Where | Nearest thing we collect |
|---|---|---|---|
| Stayed to watch or swiped away | Does the first second stop the thumb | Studio, Analytics, Content, Shorts; or one video, Overview | Engaged views over all views, usually about 4 points lower |
| Shown in feed | How often YouTube offered a Short | Studio, Analytics, Content, Shorts. The assistant said "no data" | None; cover impressions cover search, home and channel page only |
| New, casual, regular viewers | Do people come back. 30 Dec: 4,203, 13 returning, 0 | Studio, Analytics, Audience | Subscribed or not: 2.4% of views |
| Monthly audience, unique viewers | People, not views. 30 Dec: 4,696 | Studio, Analytics, Audience | None on YouTube; Facebook and Instagram give people reached |
| When your viewers are on YouTube | Best hour. 30 Dec: 7 to 10 PM, Sunday 11 AM to 11 PM | Studio, Analytics, Audience | None; views come per day, not per hour |
| What your audience watches, channels they watch | Topics and rivals to learn from | Studio, Analytics, Audience. Hidden, channel too small | `suggested_beside`, and the Monday niche study |
| Key moments text (intro, spikes, dips) | Where viewers leave | Studio, one video, Engagement | We have the full curve; agrees within half a point |
| Real-time, last 60 minutes and 48 hours | Is a new Short moving | Studio, Analytics, Overview, right side | Public view counter, read when needed |
| Watched on mute, subtitles used | Are captions read | Studio, one video, Advanced mode | Subtitle report added, first file about 1 January; Facebook sound-on: 99% |
| RPM, revenue | Money | Studio, Analytics, Revenue | None: not monetized |
| Instagram: follower ages, follows per reel, curve per reel | Who follows, where viewers leave | Instagram app, Professional dashboard, or View insights on the reel | Skip rate and average time; ages open at 100 followers |
| Facebook: audience tab, suggested times | Page followers' ages and hours | Meta Business Suite, Insights, Audience | Ages per reel, by time watched |

## 6. Sid's list from YouTube, line by line

"YouTube" is the rank in the list Sid pasted. "For us" is our own rank for a small Shorts channel (judgement): what can change a decision this month.

| Line | YouTube | For us | State | Why our rank |
|---|---|---|---|---|
| Audience retention, drop-off curve | High | **1** | Collected, every video | Shows the exact line to fix |
| Stayed to watch or swiped | High | **2** | App only; stand-in collected | Decides if the feed keeps showing a Short |
| Average view duration and % | High | **3** | Collected | Compare only within the same length |
| Views and engaged views | High | **4** | Collected | The result, not the cause |
| New and returning viewers | High | **6** | App only | 13 of about 4,200 came back: our clearest gap |
| Traffic sources | High | 7 | Collected | 91% Shorts feed; changes slowly |
| Covers shown and click rate | High | **10, lower than YouTube's rank** | Collected | Shorts feed shows no cover; it matters only in search and on the channel page, about 4,100 showings a month |
| Subscribers gained and lost | Medium | 8 | Collected | Needed for income; still tiny |
| Likes, comments, shares | Medium | 9 | Collected | Shares to WhatsApp reach families |
| Watch time hours | Medium | 12 | Collected | Shorts hours don't count towards the 4,000 |
| Audience interests | Medium | 13 | App only, hidden | Opens when the channel grows |
| When viewers are on YouTube | Medium | 11 | App only | Useful once for the slot; YouTube says the hour matters little for Shorts |
| RPM and revenue | Medium | last | Refused | Not monetized |
| Age and gender | Low | **5, higher than YouTube's rank** | Collected on YouTube and Facebook | It is Sid's question: viewers over 50 |
| Country, city | Low | 14 | Collected | 89% India; no Indian states on YouTube, but Facebook gives them |
| Device, where it played | Low | 15 | Collected | TV grows, and older people watch on TV |
| Cards, end screens, playlists | Low | last | Asked; 0 | Shorts can't show cards or end screens |
| Real-time | Low | last | App only | No decision depends on it |
| Live, other systems, subtitles, sharing apps, CPM, shopping | Low | sharing apps 9, rest last | Sharing and systems collected, subtitles asked; live, CPM, shopping don't apply | We don't do live, ads or products |

## 7. Where the numbers are

- `data/analytics/yugyogii-retention.json` and `.md`: curves, and the readable map with the line at each fall (YouTube, Facebook, Instagram skip rates).
- `data/analytics/yugyogii-youtube-videos.json`: every split per YouTube video.
- `data/analytics/<date>.json`, `youtube.yugyogii.audience` and `.reach`: channel splits, covers, subtitle and playlist reports.
- `data/analytics/yugyogii-meta-all-posts.json`: every Facebook and Instagram number per post; `refused` lists what Meta said no to that day.
- `data/analytics/yugyogii-meta-<date>.json`: the short daily table, unchanged.

## 8. New permissions: none needed

The only locked numbers are money (YouTube's monetary permission, Meta's monetization access) and they would read 0. Ask Sid again only when a channel starts to earn.
