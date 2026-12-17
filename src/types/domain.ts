export type DataFreshness =
  | 'realtime'
  | 'scheduled'
  | 'historical'
  | 'manual_verified'
  | 'unavailable';

export interface DataProvenance {
  source: string;
  sourceUrl?: string;
  updatedAt: string;
  freshness: DataFreshness;
  note?: string;
}

export type TournamentLevel =
  | 'World Tour Finals'
  | 'Super 1000'
  | 'Super 750'
  | 'Super 500'
  | 'Super 300'
  | 'World Championships'
  | 'Sudirman Cup'
  | 'Thomas & Uber Cup'
  | 'Asian Games'
  | 'Olympics';

export type Discipline = 'MS' | 'WS' | 'MD' | 'WD' | 'XD';

export const DISCIPLINE_LABELS: Record<Discipline, string> = {
  MS: '男单',
  WS: '女单',
  MD: '男双',
  WD: '女双',
  XD: '混双',
};

export type MatchStatus =
  | 'upcoming'
  | 'live'
  | 'finished'
  | 'retired'
  | 'walkover'
  | 'no_live_data';

export const MATCH_STATUS_LABELS: Record<MatchStatus, string> = {
  upcoming: '即将开始',
  live: '正在进行',
  finished: '已结束',
  retired: '退赛',
  walkover: '弃权',
  no_live_data: '暂无实时数据',
};

export interface TournamentChampion {
  discipline: Discipline;
  winnerZh: string;
  winnerEn: string;
  winnerFlag: string;
  runnerUpZh?: string;
  runnerUpFlag?: string;
  scoreText?: string;
  match_id?: string;
}

export interface Tournament {
  tournament_id: string;
  nameZh: string;
  nameEn: string;
  level: TournamentLevel;
  levelLabelZh: string;
  priority: 1 | 2 | 3;
  startDate: string; // YYYY-MM-DD
  endDate: string;
  month: number; // 1-12
  cityZh: string;
  countryZh: string;
  venue?: string;
  prizeMoney?: string;
  status: 'completed' | 'ongoing' | 'upcoming';
  badgeColor: 'teal' | 'amber' | 'blue' | 'slate' | 'crimson' | 'purple';
  shortCode: string;
  officialUrl: string;
  bwfMatchCentreUrl: string;
  season: number;
  champions?: TournamentChampion[];
  provenance: DataProvenance;
}

export interface Athlete {
  athlete_id: string;
  nameZh: string;
  nameEn: string;
  association: string; // CHN, DEN, KOR, JPN, INA, MAS, IND, TPE, FRA, THA, CAN
  countryZh: string;
  flag: string;
  discipline: Discipline;
  partnerId?: string;
  worldRank?: number;
  rankUpdatedAt?: string;
  hand?: '右手' | '左手';
  playStyle?: string;
  notableTitles: string[];
  officialProfileUrl: string;
  equipmentIds?: string[];
}

export interface WorldRankingEntry {
  rank: number;
  discipline: Discipline;
  athlete_ids: string[];
  displayNameZh: string;
  displayNameEn: string;
  association: string;
  flag: string;
  movement?: 'up' | 'down' | 'same';
  note?: string;
  provenance: DataProvenance;
}

export interface GameScore {
  game: number;
  scoreA: number;
  scoreB: number;
}

export interface LiveTextEvent {
  id: string;
  game: number;
  scoreText: string;
  timestampLabel: string;
  type:
    | 'match_start'
    | 'game_start'
    | 'interval'
    | 'key_point'
    | 'turning_point'
    | 'game_end'
    | 'match_end'
    | 'info';
  title: string;
  detail: string;
  isDerivedSummary: boolean; // 明确区分是否为基于赛果整理的复盘节点，而非第三方逐球实时推送
}

export interface MatchStats {
  durationMinutes?: number;
  hasOfficialDetailStats: boolean;
  /** 由真实官方每局比分直接计算得出的客观指标 */
  derived: {
    totalPointsA: number;
    totalPointsB: number;
    gamesWonA: number;
    gamesWonB: number;
    largestGameMarginA: number;
    largestGameMarginB: number;
    deuceGames: number;
  };
  /** 仅当官方数据源提供真实技术统计时才填充；否则留空不编造 */
  verifiedOfficial?: {
    smashWinnersA?: number;
    smashWinnersB?: number;
    netWinnersA?: number;
    netWinnersB?: number;
    unforcedErrorsA?: number;
    unforcedErrorsB?: number;
    longestRally?: number;
    servicePointsWonA?: number;
    servicePointsWonB?: number;
    maxConsecutiveA?: number;
    maxConsecutiveB?: number;
  };
  provenance: DataProvenance;
}

export interface Match {
  match_id: string;
  tournament_id: string;
  discipline: Discipline;
  roundZh: string;
  roundEn: string;
  date: string; // YYYY-MM-DD
  scheduledTime: string; // HH:mm
  court?: string;
  status: MatchStatus;
  sideA: {
    athlete_ids: string[];
    displayNameZh: string;
    displayNameEn: string;
    association: string;
    flag: string;
    seed?: string;
  };
  sideB: {
    athlete_ids: string[];
    displayNameZh: string;
    displayNameEn: string;
    association: string;
    flag: string;
    seed?: string;
  };
  scores: GameScore[];
  winnerSide?: 'A' | 'B';
  h2hNote?: string;
  summaryZh?: string;
  keyTurningPointZh?: string;
  nextRoundNote?: string;
  liveText: LiveTextEvent[];
  liveTextMode: 'official_live' | 'verified_recap' | 'unavailable';
  stats?: MatchStats;
  officialMatchUrl: string;
  video_ids: string[];
  featured?: boolean;
  provenance: DataProvenance;
}

export type NewsCategory =
  | '赛事焦点'
  | '赛前分析'
  | '比赛战报'
  | '赛后报道'
  | '球员动态'
  | '排名变化'
  | '赛事公告'
  | '规则变化'
  | '装备资讯'
  | '羽坛动态';

export interface NewsArticle {
  news_id: string;
  title: string;
  subtitle?: string;
  summary: string;
  contentParagraphs: string[];
  isSummaryOnly: boolean; // 外部来源仅展示经核实摘要与原文链接，不全文转载
  category: NewsCategory;
  priority: 1 | 2 | 3 | 4; // 1: Super1000/750/Finals, 2: Super500/300, 3: BWF公告/排名/球员, 4: 装备/行业
  publishedAt: string; // ISO
  source: string;
  sourceUrl: string;
  accentTheme: 'navy' | 'blue' | 'orange' | 'emerald';
  tournament_id?: string;
  match_ids?: string[];
  athlete_ids?: string[];
  equipment_ids?: string[];
  lesson_ids?: string[];
  tags: string[];
  provenance: DataProvenance;
}

export type EquipmentCategory = 'racket' | 'shoes' | 'shuttlecock' | 'accessories';

export const EQUIPMENT_CATEGORY_LABELS: Record<EquipmentCategory, string> = {
  racket: '羽毛球拍',
  shoes: '羽毛球鞋',
  shuttlecock: '羽毛球',
  accessories: '球线与配件',
};

export interface PurchaseLink {
  platform: '京东' | '天猫' | '淘宝' | '品牌官方商城' | '中羽在线参考';
  label: string;
  url: string;
  note?: string;
}

export interface EquipmentItem {
  equipment_id: string;
  category: EquipmentCategory;
  subCategory?: string; // 球线 / 手胶 / 球包 / 护具 / 天然鹅毛 / 尼龙球
  brand: 'YONEX' | 'LI-NING' | 'VICTOR' | 'Kawasaki' | 'Kumpoo' | '其他';
  brandZh: string;
  model: string;
  nameZh: string;
  releaseYear: number;
  positioning: string;
  shortDesc: string;
  targetLevel: ('零基础' | '进阶' | '高阶实战')[];
  playStyle: ('暴力进攻' | '速度连贯' | '全面拉吊' | '防守控球' | '综合训练')[];
  /** 品牌官方公开参数（严格与主观测评分离） */
  officialSpecs: Record<string, string>;
  /** 球拍核心筛选字段 */
  racketFilters?: {
    weightClass: '3U' | '4U' | '5U' | '3U/4U' | '4U/5U';
    gripSize: string;
    balanceType: '头重进攻' | '平衡全面' | '头轻速度';
    balanceMm?: string;
    shaftFlex: '超硬' | '硬' | '适中偏硬' | '适中' | '偏软';
    maxTensionLbs: number;
  };
  officialTechNotes: string[];
  /** 专业性能评估（无可靠测评数据时设为 undefined，页面显示“暂无测评”） */
  proScores?: {
    attack: number;
    defense: number;
    control: number;
    continuity: number;
    forgiveness: number;
    reviewerNote: string;
  };
  /** 用户评分（未接入中羽在线实时评价接口前不伪造用户评分） */
  userRating?: {
    score: number;
    sampleCount: number;
    source: string;
  };
  /** 平台综合评分（仅当存在可靠来源时才计算） */
  platformScore?: number;
  pros: string[];
  cons: string[];
  suitableFor: string[];
  msrpCny?: number;
  referencePriceMin: number;
  referencePriceMax: number;
  priceUpdatedAt: string;
  priceNote: string;
  purchaseLinks: PurchaseLink[];
  relatedEquipmentIds: string[];
  visualPalette: { primary: string; secondary: string; accent: string };
  popularRank: number;
  provenance: DataProvenance;
}

export type LessonCategoryId =
  | 'beginner'
  | 'basic_strokes'
  | 'footwork'
  | 'advanced'
  | 'singles_tactics'
  | 'doubles_tactics'
  | 'drills';

export type DiagramType =
  | 'court_overview'
  | 'grip_forehand'
  | 'grip_backhand'
  | 'ready_stance'
  | 'serve_trajectory'
  | 'overhead_clear'
  | 'smash_angle'
  | 'drop_net'
  | 'lift_defense'
  | 'drive_flat'
  | 'footwork_six_point'
  | 'footwork_step'
  | 'singles_zone'
  | 'doubles_attack'
  | 'doubles_defense'
  | 'drill_multiball';

export interface Lesson {
  lesson_id: string;
  order: number;
  categoryId: LessonCategoryId;
  categoryName: string;
  title: string;
  difficulty: '零基础' | '入门' | '进阶' | '专业';
  durationMinutes: number;
  summary: string;
  diagramType: DiagramType;
  diagramCaption: string;
  standardSteps: string[];
  keyPoints: string[];
  commonMistakes: string[];
  correctionMethods: string[];
  practiceDrills: string[];
  setsAndReps: string;
  safetyTips: string[];
  relatedLessonIds: string[];
  /** 站内可嵌入播放的真实公开视频源（优先 Bilibili 国内直连，可选 YouTube BWF 官方） */
  embedBilibiliBvid?: string;
  embedYoutubeId?: string;
  videoTitle?: string;
  officialVideoUrl?: string;
  officialVideoSource?: string;
  tags: string[];
}

export interface VideoResource {
  video_id: string;
  title: string;
  type: 'live_portal' | 'full_replay' | 'highlights' | 'classic' | 'player_focus';
  platform: 'Bilibili 站内播放' | 'BWF TV (YouTube)' | '双源站内播放 (B站 / BWF TV)' | 'BWF 官方网站' | '央视频 / 咪咕体育';
  url: string;
  embedBilibiliBvid?: string;
  embedYoutubeId?: string;
  tournament_id?: string;
  match_id?: string;
  athlete_ids?: string[];
  discipline?: Discipline;
  publishedAt: string;
  durationLabel?: string;
  regionNotice: string;
  isFreePublic: boolean;
  note: string;
}

export interface TrainingLog {
  id: string;
  date: string; // YYYY-MM-DD
  durationMinutes: number;
  focusArea: string;
  repsOrSets: string;
  feeling: '极佳' | '良好' | '一般' | '偏累';
  selfRating: 1 | 2 | 3 | 4 | 5;
  notes: string;
  createdAt: string;
}

export interface TrainingGoal {
  weeklySessions: number;
  minutesPerSession: number;
  currentStage: '零基础入门' | '基础定型' | '进阶实战' | '业余高阶';
  targetSkills: string[];
}

export interface UserPersistedState {
  completedLessonIds: string[];
  favoriteLessonIds: string[];
  recentLessonIds: string[];
  favoriteMatchIds: string[];
  favoriteNewsIds: string[];
  myEquipmentIds: string[];
  compareEquipmentIds: string[];
  trainingLogs: TrainingLog[];
  trainingGoal: TrainingGoal;
  searchHistory: string[];
  recentViewed: { type: 'lesson' | 'match' | 'news' | 'equipment'; id: string; title: string; viewedAt: string }[];
  customMatches: Match[];
  customNews: NewsArticle[];
}
