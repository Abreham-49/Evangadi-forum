import React from 'react'
import Layout from '../../components/Layout/Layout'
import Login from '../Auth/Login'
import Footer from '../../components/Footer/Footer'

function Landing() {
  return (
    <Layout>
        <Login/>
        <Footer />
    </Layout>
  )
}

export default Landing