import { useState, useCallback } from 'react';
import axios from 'axios';

const NHTSA_BASE_URL = 'https://vpic.nhtsa.dot.gov/api/vehicles';
const NHTSA_API_URL = 'https://api.nhtsa.gov';

export const useNHTSAAPI = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchVehicleData = useCallback(async (vin) => {
    setLoading(true);
    setError(null);
    setData(null);

    try {
      const decodeResponse = await axios.get(
        `${NHTSA_BASE_URL}/DecodeVin/${vin}?format=json`
      );
      
      const decodeResults = decodeResponse.data.Results || [];
      const vehicleInfo = {};
      
      decodeResults.forEach(item => {
        if (item.Value && item.Value !== 'Not Applicable' && item.Value !== '') {
          vehicleInfo[item.Variable] = item.Value;
        }
      });

      const make = vehicleInfo['Make'] || '';
      const model = vehicleInfo['Model'] || '';
      const modelYear = vehicleInfo['Model Year'] || '';

      let recalls = [];
      if (make && modelYear) {
        try {
          const recallResponse = await axios.get(
            `${NHTSA_BASE_URL}/getallmanufacturerrecalls`,
            { params: { manufacturer: make, modelYear: modelYear, format: 'json' } }
          );
          const allRecalls = recallResponse.data.Results || [];
          recalls = allRecalls.filter(recall => {
            const recallModel = (recall.Model || '').toLowerCase();
            const ourModel = model.toLowerCase();
            return recallModel.includes(ourModel) || ourModel.includes(recallModel);
          });
        } catch (e) { console.warn('Recalls failed:', e.message); }
      }

      let safetyRatings = null;
      if (make && model && modelYear) {
        try {
          const safetyResponse = await axios.get(
            `${NHTSA_BASE_URL}/SafetyRatings/modelyear/${modelYear}/make/${encodeURIComponent(make)}/model/${encodeURIComponent(model)}`,
            { params: { format: 'json' } }
          );
          safetyRatings = safetyResponse.data.Results || [];
        } catch (e) { console.warn('Safety ratings failed:', e.message); }
      }

      let complaints = [];
      if (make && model && modelYear) {
        try {
          const complaintResponse = await axios.get(
            `${NHTSA_API_URL}/complaints/complaintsByVehicle`,
            { params: { make: make, model: model, modelYear: modelYear, format: 'json' } }
          );
          complaints = (complaintResponse.data.results || []).slice(0, 15);
        } catch (e) { console.warn('Complaints failed:', e.message); }
      }

      let investigations = [];
      if (make && model && modelYear) {
        try {
          const invResponse = await axios.get(
            `${NHTSA_API_URL}/investigations/investigationsByVehicle`,
            { params: { make: make, model: model, modelYear: modelYear, format: 'json' } }
          );
          investigations = (invResponse.data.results || []).slice(0, 10);
        } catch (e) { console.warn('Investigations failed:', e.message); }
      }

      let manufacturerComms = [];
      try {
        const commResponse = await axios.get(
          `${NHTSA_BASE_URL}/GetManufacturerCommunications/${make}?format=json`
        );
        manufacturerComms = (commResponse.data.Results || []).slice(0, 10);
      } catch (e) { console.warn('Manufacturer comms failed:', e.message); }

      let vehicleDetails = {};
      try {
        const detailsResponse = await axios.get(
          `${NHTSA_BASE_URL}/DecodeVinValues/${vin}?format=json`
        );
        vehicleDetails = detailsResponse.data.Results?.[0] || {};
      } catch (e) { console.warn('Details failed:', e.message); }

      setData({
        vehicleInfo,
        recalls,
        safetyRatings,
        complaints,
        investigations,
        manufacturerComms,
        vehicleDetails,
        raw: decodeResults
      });

    } catch (err) {
      console.error('API Error:', err);
      setError(err.response?.data?.message || err.message || 'Failed to fetch vehicle data.');
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setData(null);
    setError(null);
    setLoading(false);
  }, []);

  return { data, loading, error, fetchVehicleData, reset };
};