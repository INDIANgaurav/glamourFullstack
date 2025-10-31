import { Segmented } from 'antd'
import React from 'react'

const TodayActivity = () => {

    const [clockType, setClockType] = React.useState<'Not Clock In Today' | 'Clock In Today'>('Not Clock In Today')

    return (
        <div className='bg-white rounded-lg shadow-sm border border-gray-200 p-2 md:p-4'>
            <Segmented options={['Not Clock In Today', 'Clock In Today']} block value={clockType} onChange={setClockType} />


        </div>
    )
}

export default TodayActivity