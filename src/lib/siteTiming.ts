/** TEMP: set true to restore 幸运抽奖强制弹窗（用户要求暂时拿掉） */
export const LOTTERY_ENABLED = false

/** Keep these timings stable — do not change unless the user explicitly asks. */
export const SITE_TIMING = {
  /**
   * LOCKED FOREVER — 用户反复强调：
   * 「进入我的主页面才开始计算7秒再出抽奖环节」
   * Start ONLY when main home Hero is on screen (after intro). Then exactly 7000ms.
   * NEVER start from 18+ or intro. Do not change unless user explicitly asks in that message.
   */
  LOTTERY_DELAY_MS: 7000,
  /** Each full-screen uniform stays this long, then calmly switches to the next */
  INTRO_FLASH_MS: 2800,
  /** Wheel spin duration */
  LOTTERY_SPIN_MS: 4000,
  /** Fireworks when lottery opens */
  LOTTERY_FIREWORKS_MS: 3000,
} as const
