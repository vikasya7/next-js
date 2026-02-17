import React from 'react'

const Dashboardlayout = ({feed,stats}) => {
  return (
    <div style={{display:"flex",gap:"20px"}}>
        <div>{feed}</div>
        <dib>{stats}</dib>
    </div>
  )
}

export default Dashboardlayout