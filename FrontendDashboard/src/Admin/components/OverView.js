import React from 'react'

const OverView = (props) => {
    const dataSeries = props.dataSeries
    useEffect(() => {
        axios.get(`/api/v1/analysis/data-series/byid/${id}/`)
            .then(response => {
                setDatasery(response.data);
                
                console.log()
                setDataLoaded(true)

            })
            .catch(error => {
                console.error('Error fetching DataSery:', error);
                console.log('test')

            });


    }, []);

  return (
    <div>
      
    </div>
  )
}

export default OverView
