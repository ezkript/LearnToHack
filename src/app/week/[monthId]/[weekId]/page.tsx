'use client'

import WeekDetail from '../../../../components/WeekDetail'

interface WeekPageProps {
  params: Promise<{
    monthId: string
    weekId: string
  }>
}

export default async function WeekPage({ params }: WeekPageProps) {
  const { monthId, weekId } = await params;
  
  return (
    <WeekDetail 
      monthId={monthId}
      weekId={weekId}
    />
  )
}
