import ReactGA from 'react-ga4'

export function initGA() {
    const measurementId = process.env.NEXT_PUBLIC_GA_ID
    console.log('id : ', measurementId)
    if (!measurementId) {
        console.warn('GA ID not found in environment variables')
        return
    }
    ReactGA.initialize(measurementId)
}

export function logPageView(url: string) {
    ReactGA.send({ hitType: 'pageview', page: url })
}

export function logEvent(action: string, category: string, label?: string, value?: number) {
    ReactGA.event({ action, category, label, value })
}