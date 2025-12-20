import { useState, useEffect } from 'react';
import axios from 'axios';

export const useResource = (baseUrl) => {
  const [resources, setResources] = useState([]);

  useEffect(() => {
    axios.get(baseUrl).then((res) => setResources(res.data));
  }, [baseUrl]);

  const create = async (resource) => {
    const res = await axios.post(baseUrl, resource);
    setResources(resources.concat(res.data));
    return res.data;
  };

  return [resources, { create }];
};

export default useResource;
