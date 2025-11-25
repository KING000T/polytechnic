import { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } from 'firebase/data-connect';

export const connectorConfig = {
  connector: 'example',
  service: 'educonnect-hub',
  location: 'us-east4'
};

export const createFacilityRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateFacility');
}
createFacilityRef.operationName = 'CreateFacility';

export function createFacility(dc) {
  return executeMutation(createFacilityRef(dc));
}

export const listFacilitiesRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListFacilities');
}
listFacilitiesRef.operationName = 'ListFacilities';

export function listFacilities(dc) {
  return executeQuery(listFacilitiesRef(dc));
}

export const createGrievanceRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateGrievance', inputVars);
}
createGrievanceRef.operationName = 'CreateGrievance';

export function createGrievance(dcOrVars, vars) {
  return executeMutation(createGrievanceRef(dcOrVars, vars));
}

export const listMyGrievancesRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListMyGrievances');
}
listMyGrievancesRef.operationName = 'ListMyGrievances';

export function listMyGrievances(dc) {
  return executeQuery(listMyGrievancesRef(dc));
}

