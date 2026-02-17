import React from 'react'

const page = async({params}) => {
    const res=await params
    const id=res.id
    const reviewId=res.reviewId
  return (
    <div>
        page: {id} : {reviewId}
    </div>
  )
}

export default page