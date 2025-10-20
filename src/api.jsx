import axios from 'axios';


//if I had more time I would do a fetch call that awaits the response and then returns the data but the API is not responsive.
const BASE_URL = 'https://fedskillstest.coalitiontechnologies.workers.dev';

export const fetchPatients = async () => {

    const response = await axios.get(BASE_URL);

    if (response.status !== 200) {

        throw new Error('API request failed');

    }

    return response.data;

};