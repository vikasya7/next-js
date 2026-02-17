import React from 'react'

const Page = async({params}) => {
    const res=await params
  return (
    <div>
          {params.slug ? params.slug.join(" / ") : "Docs Home"}
    </div>
  )
}

export default Page