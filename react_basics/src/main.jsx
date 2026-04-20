import{ strictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { Auth0provider } from '@auth0/auth0-react'

createRoot(document.getElementById('root')).render(
  <Auth0provider
domain="dev-sywjxhuutvkqjbqa.us.auth0.com"
clientID='PSJgpuziA8ZVB6PUGA7oA8nx610xs9t4'
authorizationParams={{redirect_uri:window.location.orgin}}>
  <App/>
</Auth0provider>)

