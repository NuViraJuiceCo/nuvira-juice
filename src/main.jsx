import React from 'react'
import ReactDOM from 'react-dom/client'
import App from '@/App.jsx'
import '@/index.css'
import '@/styles/desktop-storefront.css'
import '@/styles/desktop-home.css'
import '@/styles/desktop-utility.css'
import '@/styles/desktop-brand.css'
import '@/styles/native-customer-theme.css'
import { isNativeAppRuntime } from '@/lib/nativeRuntime'
import { initializeNativeLiveUpdates } from '@/lib/nativeLiveUpdates'

if (isNativeAppRuntime()) document.documentElement.dataset.nativeApp = 'true'

initializeNativeLiveUpdates()

ReactDOM.createRoot(document.getElementById('root')).render(
  <App />
)
