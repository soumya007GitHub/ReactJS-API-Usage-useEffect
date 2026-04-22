import React from 'react'

const Card = ({ details }
) => {
  return (
    <div className="w-64 h-72 rounded-xl overflow-hidden my-5">
      <a href={details.url} target="_blank">
        <div className="h-4/5">
          <img src={details.download_url} className='w-full h-full object-cover rounded-xl' />
        </div>
        <div className="h-1/5 flex items-center justify-center px-2">
          <h3 className='my-2'><em>By - {details.author}</em></h3>
        </div>
      </a>
    </div>
  )
}

export default Card