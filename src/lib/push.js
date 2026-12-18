/**
 * Web push via OneSignal. The SDK (≈50 KB) is loaded only when a visitor opens a page
 * that offers job alerts, so the rest of the site stays fast.
 */
export const ONESIGNAL_APP_ID = '38f0987a-f572-45a7-a336-d95af8896555'

let ready = null

export function loadPush() {
  if (ready) return ready
  ready = new Promise((resolve, reject) => {
    window.OneSignalDeferred = window.OneSignalDeferred || []
    window.OneSignalDeferred.push(async (OneSignal) => {
      try {
        await OneSignal.init({
          appId: ONESIGNAL_APP_ID,
          serviceWorkerPath: 'OneSignalSDKWorker.js',
          serviceWorkerParam: { scope: '/' },
          notifyButton: { enable: false },
          allowLocalhostAsSecureOrigin: true,
        })
        resolve(OneSignal)
      } catch (e) { reject(e) }
    })
    const s = document.createElement('script')
    s.src = 'https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js'
    s.defer = true
    s.onerror = () => reject(new Error('Could not load notification service'))
    document.head.appendChild(s)
  })
  ready.catch(() => { ready = null })
  return ready
}

export const pushSupported = () =>
  typeof window !== 'undefined' && 'Notification' in window && 'serviceWorker' in navigator && 'PushManager' in window

/** iPhone/iPad only allow web push from a site added to the Home Screen. */
export const needsIOSInstall = () => {
  if (typeof navigator === 'undefined') return false
  const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  const standalone = window.navigator.standalone === true || window.matchMedia?.('(display-mode: standalone)').matches
  return ios && !standalone
}

export const permissionState = () => (pushSupported() ? Notification.permission : 'unsupported')

const CAT_KEY = 'js-alert-cats'
export const savedCats = () => { try { return JSON.parse(localStorage.getItem(CAT_KEY)) || [] } catch { return [] } }

/** cats = [] means every category. */
export async function subscribe(cats, allCats) {
  const OneSignal = await loadPush()
  await OneSignal.Notifications.requestPermission()
  if (Notification.permission !== 'granted') return false
  await OneSignal.User.PushSubscription.optIn()
  const tags = {}
  if (!cats.length) tags.all = '1'
  for (const c of cats) tags[`cat_${c}`] = '1'
  await OneSignal.User.addTags(tags)
  const remove = [...(cats.length ? ['all'] : []), ...allCats.filter(c => !cats.includes(c)).map(c => `cat_${c}`)]
  if (remove.length) await OneSignal.User.removeTags(remove)
  localStorage.setItem(CAT_KEY, JSON.stringify(cats))
  return true
}

export async function isSubscribed() {
  if (permissionState() !== 'granted') return false
  try {
    const OneSignal = await loadPush()
    return !!OneSignal.User.PushSubscription.optedIn
  } catch { return false }
}

export async function unsubscribe() {
  const OneSignal = await loadPush()
  await OneSignal.User.PushSubscription.optOut()
}
