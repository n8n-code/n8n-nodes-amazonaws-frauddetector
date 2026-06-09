import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Batch Create Variable",
					"value": "Batch Create Variable",
					"action": "Batch Create Variable",
					"description": "Creates a batch of variables.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.BatchCreateVariable"
						}
					}
				},
				{
					"name": "Batch Get Variable",
					"value": "Batch Get Variable",
					"action": "Batch Get Variable",
					"description": "Gets a batch of variables.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.BatchGetVariable"
						}
					}
				},
				{
					"name": "Cancel Batch Import Job",
					"value": "Cancel Batch Import Job",
					"action": "Cancel Batch Import Job",
					"description": " Cancels an in-progress batch import job.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.CancelBatchImportJob"
						}
					}
				},
				{
					"name": "Cancel Batch Prediction Job",
					"value": "Cancel Batch Prediction Job",
					"action": "Cancel Batch Prediction Job",
					"description": "Cancels the specified batch prediction job.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.CancelBatchPredictionJob"
						}
					}
				},
				{
					"name": "Create Batch Import Job",
					"value": "Create Batch Import Job",
					"action": "Create Batch Import Job",
					"description": "Creates a batch import job. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.CreateBatchImportJob"
						}
					}
				},
				{
					"name": "Create Batch Prediction Job",
					"value": "Create Batch Prediction Job",
					"action": "Create Batch Prediction Job",
					"description": "Creates a batch prediction job.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.CreateBatchPredictionJob"
						}
					}
				},
				{
					"name": "Create Detector Version",
					"value": "Create Detector Version",
					"action": "Create Detector Version",
					"description": "Creates a detector version. The detector version starts in a <code>DRAFT</code> status.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.CreateDetectorVersion"
						}
					}
				},
				{
					"name": "Create List",
					"value": "Create List",
					"action": "Create List",
					"description": "<p> Creates a list. </p> <p>List is a set of input data for a variable in your event dataset. You use the input data in a rule that's associated with your detector. For more information, see <a href=\"https://docs.aws.amazon.com/frauddetector/latest/ug/lists.html\">Lists</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.CreateList"
						}
					}
				},
				{
					"name": "Create Model",
					"value": "Create Model",
					"action": "Create Model",
					"description": "Creates a model using the specified model type.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.CreateModel"
						}
					}
				},
				{
					"name": "Create Model Version",
					"value": "Create Model Version",
					"action": "Create Model Version",
					"description": "Creates a version of the model using the specified model type and model id. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.CreateModelVersion"
						}
					}
				},
				{
					"name": "Create Rule",
					"value": "Create Rule",
					"action": "Create Rule",
					"description": "Creates a rule for use with the specified detector. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.CreateRule"
						}
					}
				},
				{
					"name": "Create Variable",
					"value": "Create Variable",
					"action": "Create Variable",
					"description": "Creates a variable.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.CreateVariable"
						}
					}
				},
				{
					"name": "Delete Batch Import Job",
					"value": "Delete Batch Import Job",
					"action": "Delete Batch Import Job",
					"description": "Deletes the specified batch import job ID record. This action does not delete the data that was batch imported. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteBatchImportJob"
						}
					}
				},
				{
					"name": "Delete Batch Prediction Job",
					"value": "Delete Batch Prediction Job",
					"action": "Delete Batch Prediction Job",
					"description": "Deletes a batch prediction job.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteBatchPredictionJob"
						}
					}
				},
				{
					"name": "Delete Detector",
					"value": "Delete Detector",
					"action": "Delete Detector",
					"description": "<p>Deletes the detector. Before deleting a detector, you must first delete all detector versions and rule versions associated with the detector.</p> <p>When you delete a detector, Amazon Fraud Detector permanently deletes the detector and the data is no longer stored in Amazon Fraud Detector.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteDetector"
						}
					}
				},
				{
					"name": "Delete Detector Version",
					"value": "Delete Detector Version",
					"action": "Delete Detector Version",
					"description": "<p>Deletes the detector version. You cannot delete detector versions that are in <code>ACTIVE</code> status.</p> <p>When you delete a detector version, Amazon Fraud Detector permanently deletes the detector and the data is no longer stored in Amazon Fraud Detector.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteDetectorVersion"
						}
					}
				},
				{
					"name": "Delete Entity Type",
					"value": "Delete Entity Type",
					"action": "Delete Entity Type",
					"description": "<p>Deletes an entity type.</p> <p>You cannot delete an entity type that is included in an event type.</p> <p>When you delete an entity type, Amazon Fraud Detector permanently deletes that entity type and the data is no longer stored in Amazon Fraud Detector.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteEntityType"
						}
					}
				},
				{
					"name": "Delete Event",
					"value": "Delete Event",
					"action": "Delete Event",
					"description": "<p>Deletes the specified event.</p> <p>When you delete an event, Amazon Fraud Detector permanently deletes that event and the event data is no longer stored in Amazon Fraud Detector.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteEvent"
						}
					}
				},
				{
					"name": "Delete Event Type",
					"value": "Delete Event Type",
					"action": "Delete Event Type",
					"description": "<p>Deletes an event type.</p> <p>You cannot delete an event type that is used in a detector or a model.</p> <p>When you delete an event type, Amazon Fraud Detector permanently deletes that event type and the data is no longer stored in Amazon Fraud Detector.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteEventType"
						}
					}
				},
				{
					"name": "Delete Events By Event Type",
					"value": "Delete Events By Event Type",
					"action": "Delete Events By Event Type",
					"description": "Deletes all events of a particular event type.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteEventsByEventType"
						}
					}
				},
				{
					"name": "Delete External Model",
					"value": "Delete External Model",
					"action": "Delete External Model",
					"description": "<p>Removes a SageMaker model from Amazon Fraud Detector.</p> <p>You can remove an Amazon SageMaker model if it is not associated with a detector version. Removing a SageMaker model disconnects it from Amazon Fraud Detector, but the model remains available in SageMaker.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteExternalModel"
						}
					}
				},
				{
					"name": "Delete Label",
					"value": "Delete Label",
					"action": "Delete Label",
					"description": "<p>Deletes a label.</p> <p>You cannot delete labels that are included in an event type in Amazon Fraud Detector.</p> <p>You cannot delete a label assigned to an event ID. You must first delete the relevant event ID.</p> <p>When you delete a label, Amazon Fraud Detector permanently deletes that label and the data is no longer stored in Amazon Fraud Detector.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteLabel"
						}
					}
				},
				{
					"name": "Delete List",
					"value": "Delete List",
					"action": "Delete List",
					"description": "<p> Deletes the list, provided it is not used in a rule. </p> <p> When you delete a list, Amazon Fraud Detector permanently deletes that list and the elements in the list.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteList"
						}
					}
				},
				{
					"name": "Delete Model",
					"value": "Delete Model",
					"action": "Delete Model",
					"description": "<p>Deletes a model.</p> <p>You can delete models and model versions in Amazon Fraud Detector, provided that they are not associated with a detector version.</p> <p> When you delete a model, Amazon Fraud Detector permanently deletes that model and the data is no longer stored in Amazon Fraud Detector.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteModel"
						}
					}
				},
				{
					"name": "Delete Model Version",
					"value": "Delete Model Version",
					"action": "Delete Model Version",
					"description": "<p>Deletes a model version.</p> <p>You can delete models and model versions in Amazon Fraud Detector, provided that they are not associated with a detector version.</p> <p> When you delete a model version, Amazon Fraud Detector permanently deletes that model version and the data is no longer stored in Amazon Fraud Detector.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteModelVersion"
						}
					}
				},
				{
					"name": "Delete Outcome",
					"value": "Delete Outcome",
					"action": "Delete Outcome",
					"description": "<p>Deletes an outcome.</p> <p>You cannot delete an outcome that is used in a rule version.</p> <p>When you delete an outcome, Amazon Fraud Detector permanently deletes that outcome and the data is no longer stored in Amazon Fraud Detector.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteOutcome"
						}
					}
				},
				{
					"name": "Delete Rule",
					"value": "Delete Rule",
					"action": "Delete Rule",
					"description": "<p>Deletes the rule. You cannot delete a rule if it is used by an <code>ACTIVE</code> or <code>INACTIVE</code> detector version.</p> <p>When you delete a rule, Amazon Fraud Detector permanently deletes that rule and the data is no longer stored in Amazon Fraud Detector.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteRule"
						}
					}
				},
				{
					"name": "Delete Variable",
					"value": "Delete Variable",
					"action": "Delete Variable",
					"description": "<p>Deletes a variable.</p> <p>You can't delete variables that are included in an event type in Amazon Fraud Detector.</p> <p>Amazon Fraud Detector automatically deletes model output variables and SageMaker model output variables when you delete the model. You can't delete these variables manually.</p> <p>When you delete a variable, Amazon Fraud Detector permanently deletes that variable and the data is no longer stored in Amazon Fraud Detector.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteVariable"
						}
					}
				},
				{
					"name": "Describe Detector",
					"value": "Describe Detector",
					"action": "Describe Detector",
					"description": "Gets all versions for a specified detector.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.DescribeDetector"
						}
					}
				},
				{
					"name": "Describe Model Versions",
					"value": "Describe Model Versions",
					"action": "Describe Model Versions",
					"description": "Gets all of the model versions for the specified model type or for the specified model type and model ID. You can also get details for a single, specified model version. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.DescribeModelVersions"
						}
					}
				},
				{
					"name": "Get Batch Import Jobs",
					"value": "Get Batch Import Jobs",
					"action": "Get Batch Import Jobs",
					"description": "Gets all batch import jobs or a specific job of the specified ID. This is a paginated API. If you provide a null <code>maxResults</code>, this action retrieves a maximum of 50 records per page. If you provide a <code>maxResults</code>, the value must be between 1 and 50. To get the next page results, provide the pagination token from the <code>GetBatchImportJobsResponse</code> as part of your request. A null pagination token fetches the records from the beginning.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.GetBatchImportJobs"
						}
					}
				},
				{
					"name": "Get Batch Prediction Jobs",
					"value": "Get Batch Prediction Jobs",
					"action": "Get Batch Prediction Jobs",
					"description": "Gets all batch prediction jobs or a specific job if you specify a job ID. This is a paginated API. If you provide a null maxResults, this action retrieves a maximum of 50 records per page. If you provide a maxResults, the value must be between 1 and 50. To get the next page results, provide the pagination token from the GetBatchPredictionJobsResponse as part of your request. A null pagination token fetches the records from the beginning.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.GetBatchPredictionJobs"
						}
					}
				},
				{
					"name": "Get Delete Events By Event Type Status",
					"value": "Get Delete Events By Event Type Status",
					"action": "Get Delete Events By Event Type Status",
					"description": "Retrieves the status of a <code>DeleteEventsByEventType</code> action.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.GetDeleteEventsByEventTypeStatus"
						}
					}
				},
				{
					"name": "Get Detector Version",
					"value": "Get Detector Version",
					"action": "Get Detector Version",
					"description": "Gets a particular detector version. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.GetDetectorVersion"
						}
					}
				},
				{
					"name": "Get Detectors",
					"value": "Get Detectors",
					"action": "Get Detectors",
					"description": "Gets all detectors or a single detector if a <code>detectorId</code> is specified. This is a paginated API. If you provide a null <code>maxResults</code>, this action retrieves a maximum of 10 records per page. If you provide a <code>maxResults</code>, the value must be between 5 and 10. To get the next page results, provide the pagination token from the <code>GetDetectorsResponse</code> as part of your request. A null pagination token fetches the records from the beginning. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.GetDetectors"
						}
					}
				},
				{
					"name": "Get Entity Types",
					"value": "Get Entity Types",
					"action": "Get Entity Types",
					"description": "Gets all entity types or a specific entity type if a name is specified. This is a paginated API. If you provide a null <code>maxResults</code>, this action retrieves a maximum of 10 records per page. If you provide a <code>maxResults</code>, the value must be between 5 and 10. To get the next page results, provide the pagination token from the <code>GetEntityTypesResponse</code> as part of your request. A null pagination token fetches the records from the beginning. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.GetEntityTypes"
						}
					}
				},
				{
					"name": "Get Event",
					"value": "Get Event",
					"action": "Get Event",
					"description": "Retrieves details of events stored with Amazon Fraud Detector. This action does not retrieve prediction results.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.GetEvent"
						}
					}
				},
				{
					"name": "Get Event Prediction",
					"value": "Get Event Prediction",
					"action": "Get Event Prediction",
					"description": "Evaluates an event against a detector version. If a version ID is not provided, the detector’s (<code>ACTIVE</code>) version is used.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.GetEventPrediction"
						}
					}
				},
				{
					"name": "Get Event Prediction Metadata",
					"value": "Get Event Prediction Metadata",
					"action": "Get Event Prediction Metadata",
					"description": " Gets details of the past fraud predictions for the specified event ID, event type, detector ID, and detector version ID that was generated in the specified time period. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.GetEventPredictionMetadata"
						}
					}
				},
				{
					"name": "Get Event Types",
					"value": "Get Event Types",
					"action": "Get Event Types",
					"description": "Gets all event types or a specific event type if name is provided. This is a paginated API. If you provide a null <code>maxResults</code>, this action retrieves a maximum of 10 records per page. If you provide a <code>maxResults</code>, the value must be between 5 and 10. To get the next page results, provide the pagination token from the <code>GetEventTypesResponse</code> as part of your request. A null pagination token fetches the records from the beginning. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.GetEventTypes"
						}
					}
				},
				{
					"name": "Get External Models",
					"value": "Get External Models",
					"action": "Get External Models",
					"description": "Gets the details for one or more Amazon SageMaker models that have been imported into the service. This is a paginated API. If you provide a null <code>maxResults</code>, this actions retrieves a maximum of 10 records per page. If you provide a <code>maxResults</code>, the value must be between 5 and 10. To get the next page results, provide the pagination token from the <code>GetExternalModelsResult</code> as part of your request. A null pagination token fetches the records from the beginning. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.GetExternalModels"
						}
					}
				},
				{
					"name": "Get KMS Encryption Key",
					"value": "Get KMS Encryption Key",
					"action": "Get KMS Encryption Key",
					"description": "Gets the encryption key if a KMS key has been specified to be used to encrypt content in Amazon Fraud Detector.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.GetKMSEncryptionKey"
						}
					}
				},
				{
					"name": "Get Labels",
					"value": "Get Labels",
					"action": "Get Labels",
					"description": "Gets all labels or a specific label if name is provided. This is a paginated API. If you provide a null <code>maxResults</code>, this action retrieves a maximum of 50 records per page. If you provide a <code>maxResults</code>, the value must be between 10 and 50. To get the next page results, provide the pagination token from the <code>GetGetLabelsResponse</code> as part of your request. A null pagination token fetches the records from the beginning. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.GetLabels"
						}
					}
				},
				{
					"name": "Get List Elements",
					"value": "Get List Elements",
					"action": "Get List Elements",
					"description": " Gets all the elements in the specified list. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.GetListElements"
						}
					}
				},
				{
					"name": "Get Lists Metadata",
					"value": "Get Lists Metadata",
					"action": "Get Lists Metadata",
					"description": " Gets the metadata of either all the lists under the account or the specified list. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.GetListsMetadata"
						}
					}
				},
				{
					"name": "Get Model Version",
					"value": "Get Model Version",
					"action": "Get Model Version",
					"description": "Gets the details of the specified model version.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.GetModelVersion"
						}
					}
				},
				{
					"name": "Get Models",
					"value": "Get Models",
					"action": "Get Models",
					"description": "<p>Gets one or more models. Gets all models for the Amazon Web Services account if no model type and no model id provided. Gets all models for the Amazon Web Services account and model type, if the model type is specified but model id is not provided. Gets a specific model if (model type, model id) tuple is specified. </p> <p>This is a paginated API. If you provide a null <code>maxResults</code>, this action retrieves a maximum of 10 records per page. If you provide a <code>maxResults</code>, the value must be between 1 and 10. To get the next page results, provide the pagination token from the response as part of your request. A null pagination token fetches the records from the beginning.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.GetModels"
						}
					}
				},
				{
					"name": "Get Outcomes",
					"value": "Get Outcomes",
					"action": "Get Outcomes",
					"description": "Gets one or more outcomes. This is a paginated API. If you provide a null <code>maxResults</code>, this actions retrieves a maximum of 100 records per page. If you provide a <code>maxResults</code>, the value must be between 50 and 100. To get the next page results, provide the pagination token from the <code>GetOutcomesResult</code> as part of your request. A null pagination token fetches the records from the beginning. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.GetOutcomes"
						}
					}
				},
				{
					"name": "Get Rules",
					"value": "Get Rules",
					"action": "Get Rules",
					"description": "<p>Get all rules for a detector (paginated) if <code>ruleId</code> and <code>ruleVersion</code> are not specified. Gets all rules for the detector and the <code>ruleId</code> if present (paginated). Gets a specific rule if both the <code>ruleId</code> and the <code>ruleVersion</code> are specified.</p> <p>This is a paginated API. Providing null maxResults results in retrieving maximum of 100 records per page. If you provide maxResults the value must be between 50 and 100. To get the next page result, a provide a pagination token from GetRulesResult as part of your request. Null pagination token fetches the records from the beginning.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.GetRules"
						}
					}
				},
				{
					"name": "Get Variables",
					"value": "Get Variables",
					"action": "Get Variables",
					"description": "Gets all of the variables or the specific variable. This is a paginated API. Providing null <code>maxSizePerPage</code> results in retrieving maximum of 100 records per page. If you provide <code>maxSizePerPage</code> the value must be between 50 and 100. To get the next page result, a provide a pagination token from <code>GetVariablesResult</code> as part of your request. Null pagination token fetches the records from the beginning. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.GetVariables"
						}
					}
				},
				{
					"name": "List Event Predictions",
					"value": "List Event Predictions",
					"action": "List Event Predictions",
					"description": "<p>Gets a list of past predictions. The list can be filtered by detector ID, detector version ID, event ID, event type, or by specifying a time period. If filter is not specified, the most recent prediction is returned.</p> <p>For example, the following filter lists all past predictions for <code>xyz</code> event type - <code>{ \"eventType\":{ \"value\": \"xyz\" }” } </code> </p> <p>This is a paginated API. If you provide a null <code>maxResults</code>, this action will retrieve a maximum of 10 records per page. If you provide a <code>maxResults</code>, the value must be between 50 and 100. To get the next page results, provide the <code>nextToken</code> from the response as part of your request. A null <code>nextToken</code> fetches the records from the beginning. </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.ListEventPredictions"
						}
					}
				},
				{
					"name": "List Tags For Resource",
					"value": "List Tags For Resource",
					"action": "List Tags For Resource",
					"description": "Lists all tags associated with the resource. This is a paginated API. To get the next page results, provide the pagination token from the response as part of your request. A null pagination token fetches the records from the beginning. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.ListTagsForResource"
						}
					}
				},
				{
					"name": "Put Detector",
					"value": "Put Detector",
					"action": "Put Detector",
					"description": "Creates or updates a detector. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.PutDetector"
						}
					}
				},
				{
					"name": "Put Entity Type",
					"value": "Put Entity Type",
					"action": "Put Entity Type",
					"description": "Creates or updates an entity type. An entity represents who is performing the event. As part of a fraud prediction, you pass the entity ID to indicate the specific entity who performed the event. An entity type classifies the entity. Example classifications include customer, merchant, or account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.PutEntityType"
						}
					}
				},
				{
					"name": "Put Event Type",
					"value": "Put Event Type",
					"action": "Put Event Type",
					"description": "Creates or updates an event type. An event is a business activity that is evaluated for fraud risk. With Amazon Fraud Detector, you generate fraud predictions for events. An event type defines the structure for an event sent to Amazon Fraud Detector. This includes the variables sent as part of the event, the entity performing the event (such as a customer), and the labels that classify the event. Example event types include online payment transactions, account registrations, and authentications.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.PutEventType"
						}
					}
				},
				{
					"name": "Put External Model",
					"value": "Put External Model",
					"action": "Put External Model",
					"description": "Creates or updates an Amazon SageMaker model endpoint. You can also use this action to update the configuration of the model endpoint, including the IAM role and/or the mapped variables. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.PutExternalModel"
						}
					}
				},
				{
					"name": "Put KMS Encryption Key",
					"value": "Put KMS Encryption Key",
					"action": "Put KMS Encryption Key",
					"description": "Specifies the KMS key to be used to encrypt content in Amazon Fraud Detector.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.PutKMSEncryptionKey"
						}
					}
				},
				{
					"name": "Put Label",
					"value": "Put Label",
					"action": "Put Label",
					"description": "Creates or updates label. A label classifies an event as fraudulent or legitimate. Labels are associated with event types and used to train supervised machine learning models in Amazon Fraud Detector. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.PutLabel"
						}
					}
				},
				{
					"name": "Put Outcome",
					"value": "Put Outcome",
					"action": "Put Outcome",
					"description": "Creates or updates an outcome. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.PutOutcome"
						}
					}
				},
				{
					"name": "Send Event",
					"value": "Send Event",
					"action": "Send Event",
					"description": "Stores events in Amazon Fraud Detector without generating fraud predictions for those events. For example, you can use <code>SendEvent</code> to upload a historical dataset, which you can then later use to train a model.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.SendEvent"
						}
					}
				},
				{
					"name": "Tag Resource",
					"value": "Tag Resource",
					"action": "Tag Resource",
					"description": "Assigns tags to a resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.TagResource"
						}
					}
				},
				{
					"name": "Untag Resource",
					"value": "Untag Resource",
					"action": "Untag Resource",
					"description": "Removes tags from a resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.UntagResource"
						}
					}
				},
				{
					"name": "Update Detector Version",
					"value": "Update Detector Version",
					"action": "Update Detector Version",
					"description": " Updates a detector version. The detector version attributes that you can update include models, external model endpoints, rules, rule execution mode, and description. You can only update a <code>DRAFT</code> detector version.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateDetectorVersion"
						}
					}
				},
				{
					"name": "Update Detector Version Metadata",
					"value": "Update Detector Version Metadata",
					"action": "Update Detector Version Metadata",
					"description": "Updates the detector version's description. You can update the metadata for any detector version (<code>DRAFT, ACTIVE,</code> or <code>INACTIVE</code>). ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateDetectorVersionMetadata"
						}
					}
				},
				{
					"name": "Update Detector Version Status",
					"value": "Update Detector Version Status",
					"action": "Update Detector Version Status",
					"description": "Updates the detector version’s status. You can perform the following promotions or demotions using <code>UpdateDetectorVersionStatus</code>: <code>DRAFT</code> to <code>ACTIVE</code>, <code>ACTIVE</code> to <code>INACTIVE</code>, and <code>INACTIVE</code> to <code>ACTIVE</code>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateDetectorVersionStatus"
						}
					}
				},
				{
					"name": "Update Event Label",
					"value": "Update Event Label",
					"action": "Update Event Label",
					"description": "Updates the specified event with a new label.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateEventLabel"
						}
					}
				},
				{
					"name": "Update List",
					"value": "Update List",
					"action": "Update List",
					"description": " Updates a list. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateList"
						}
					}
				},
				{
					"name": "Update Model",
					"value": "Update Model",
					"action": "Update Model",
					"description": "Updates model description.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateModel"
						}
					}
				},
				{
					"name": "Update Model Version",
					"value": "Update Model Version",
					"action": "Update Model Version",
					"description": "Updates a model version. Updating a model version retrains an existing model version using updated training data and produces a new minor version of the model. You can update the training data set location and data access role attributes using this action. This action creates and trains a new minor version of the model, for example version 1.01, 1.02, 1.03.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateModelVersion"
						}
					}
				},
				{
					"name": "Update Model Version Status",
					"value": "Update Model Version Status",
					"action": "Update Model Version Status",
					"description": "<p>Updates the status of a model version.</p> <p>You can perform the following status updates:</p> <ol> <li> <p>Change the <code>TRAINING_IN_PROGRESS</code> status to <code>TRAINING_CANCELLED</code>.</p> </li> <li> <p>Change the <code>TRAINING_COMPLETE</code> status to <code>ACTIVE</code>.</p> </li> <li> <p>Change <code>ACTIVE</code> to <code>INACTIVE</code>.</p> </li> </ol>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateModelVersionStatus"
						}
					}
				},
				{
					"name": "Update Rule Metadata",
					"value": "Update Rule Metadata",
					"action": "Update Rule Metadata",
					"description": "Updates a rule's metadata. The description attribute can be updated.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateRuleMetadata"
						}
					}
				},
				{
					"name": "Update Rule Version",
					"value": "Update Rule Version",
					"action": "Update Rule Version",
					"description": "Updates a rule version resulting in a new rule version. Updates a rule version resulting in a new rule version (version 1, 2, 3 ...). ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateRuleVersion"
						}
					}
				},
				{
					"name": "Update Variable",
					"value": "Update Variable",
					"action": "Update Variable",
					"description": "Updates a variable.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateVariable"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.BatchCreateVariable",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Create Variable"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.BatchCreateVariable",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Batch Create Variable",
					"value": "AWSHawksNestServiceFacade.BatchCreateVariable"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Create Variable"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Variable Entries",
			"name": "variableEntries",
			"type": "json",
			"default": "[\n  {\n    \"dataType\": {},\n    \"dataSource\": {},\n    \"defaultValue\": {},\n    \"description\": {},\n    \"variableType\": {}\n  }\n]",
			"description": "The list of variables for the batch create variable request.",
			"routing": {
				"send": {
					"property": "variableEntries",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Create Variable"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "A collection of key and value pairs.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Create Variable"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Create Variable"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.BatchGetVariable",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Variable"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.BatchGetVariable",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Batch Get Variable",
					"value": "AWSHawksNestServiceFacade.BatchGetVariable"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Variable"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Names",
			"name": "names",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The list of variable names to get.",
			"routing": {
				"send": {
					"property": "names",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Variable"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Variable"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.CancelBatchImportJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Batch Import Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.CancelBatchImportJob",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Cancel Batch Import Job",
					"value": "AWSHawksNestServiceFacade.CancelBatchImportJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Batch Import Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job ID",
			"name": "jobId",
			"type": "string",
			"default": "",
			"description": "<p> The ID of an in-progress batch import job to cancel. </p> <p>Amazon Fraud Detector will throw an error if the batch import job is in <code>FAILED</code>, <code>CANCELED</code>, or <code>COMPLETED</code> state.</p>",
			"routing": {
				"send": {
					"property": "jobId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Batch Import Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Batch Import Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.CancelBatchPredictionJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Batch Prediction Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.CancelBatchPredictionJob",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Cancel Batch Prediction Job",
					"value": "AWSHawksNestServiceFacade.CancelBatchPredictionJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Batch Prediction Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job ID",
			"name": "jobId",
			"type": "string",
			"default": "",
			"description": "The ID of the batch prediction job to cancel.",
			"routing": {
				"send": {
					"property": "jobId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Batch Prediction Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Batch Prediction Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.CreateBatchImportJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Batch Import Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.CreateBatchImportJob",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Create Batch Import Job",
					"value": "AWSHawksNestServiceFacade.CreateBatchImportJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Batch Import Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job ID",
			"name": "jobId",
			"type": "string",
			"default": "",
			"description": "The ID of the batch import job. The ID cannot be of a past job, unless the job exists in <code>CREATE_FAILED</code> state.",
			"routing": {
				"send": {
					"property": "jobId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Batch Import Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input Path",
			"name": "inputPath",
			"type": "string",
			"default": "",
			"description": "The URI that points to the Amazon S3 location of your data file.",
			"routing": {
				"send": {
					"property": "inputPath",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Batch Import Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Output Path",
			"name": "outputPath",
			"type": "string",
			"default": "",
			"description": "The URI that points to the Amazon S3 location for storing your results. ",
			"routing": {
				"send": {
					"property": "outputPath",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Batch Import Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Event Type Name",
			"name": "eventTypeName",
			"type": "string",
			"default": "",
			"description": "The name of the event type.",
			"routing": {
				"send": {
					"property": "eventTypeName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Batch Import Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Iam Role Arn",
			"name": "iamRoleArn",
			"type": "string",
			"default": "",
			"description": "<p>The ARN of the IAM role created for Amazon S3 bucket that holds your data file.</p> <p>The IAM role must have read permissions to your input S3 bucket and write permissions to your output S3 bucket. For more information about bucket permissions, see <a href=\"https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-policies-s3.html\">User policy examples</a> in the <i>Amazon S3 User Guide</i>.</p>",
			"routing": {
				"send": {
					"property": "iamRoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Batch Import Job"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "A collection of key-value pairs associated with this request. ",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Batch Import Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Batch Import Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.CreateBatchPredictionJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Batch Prediction Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.CreateBatchPredictionJob",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Create Batch Prediction Job",
					"value": "AWSHawksNestServiceFacade.CreateBatchPredictionJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Batch Prediction Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job ID",
			"name": "jobId",
			"type": "string",
			"default": "",
			"description": "The ID of the batch prediction job.",
			"routing": {
				"send": {
					"property": "jobId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Batch Prediction Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input Path",
			"name": "inputPath",
			"type": "string",
			"default": "",
			"description": "The Amazon S3 location of your training file.",
			"routing": {
				"send": {
					"property": "inputPath",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Batch Prediction Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Output Path",
			"name": "outputPath",
			"type": "string",
			"default": "",
			"description": "The Amazon S3 location of your output file.",
			"routing": {
				"send": {
					"property": "outputPath",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Batch Prediction Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Event Type Name",
			"name": "eventTypeName",
			"type": "string",
			"default": "",
			"description": "The name of the event type.",
			"routing": {
				"send": {
					"property": "eventTypeName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Batch Prediction Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Detector Name",
			"name": "detectorName",
			"type": "string",
			"default": "",
			"description": "The name of the detector.",
			"routing": {
				"send": {
					"property": "detectorName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Batch Prediction Job"
					]
				}
			}
		},
		{
			"displayName": "Detector Version",
			"name": "detectorVersion",
			"type": "string",
			"default": "",
			"description": "The detector version.",
			"routing": {
				"send": {
					"property": "detectorVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Batch Prediction Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Iam Role Arn",
			"name": "iamRoleArn",
			"type": "string",
			"default": "",
			"description": "<p>The ARN of the IAM role to use for this job request.</p> <p>The IAM Role must have read permissions to your input S3 bucket and write permissions to your output S3 bucket. For more information about bucket permissions, see <a href=\"https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-policies-s3.html\">User policy examples</a> in the <i>Amazon S3 User Guide</i>.</p>",
			"routing": {
				"send": {
					"property": "iamRoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Batch Prediction Job"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "A collection of key and value pairs.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Batch Prediction Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Batch Prediction Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.CreateDetectorVersion",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Detector Version"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.CreateDetectorVersion",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Create Detector Version",
					"value": "AWSHawksNestServiceFacade.CreateDetectorVersion"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Detector Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Detector ID",
			"name": "detectorId",
			"type": "string",
			"default": "",
			"description": "The ID of the detector under which you want to create a new version.",
			"routing": {
				"send": {
					"property": "detectorId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Detector Version"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the detector version.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Detector Version"
					]
				}
			}
		},
		{
			"displayName": "External Model Endpoints",
			"name": "externalModelEndpoints",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The Amazon Sagemaker model endpoints to include in the detector version.",
			"routing": {
				"send": {
					"property": "externalModelEndpoints",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Detector Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Rules",
			"name": "rules",
			"type": "json",
			"default": "[\n  {\n    \"ruleId\": {},\n    \"ruleVersion\": {}\n  }\n]",
			"description": "The rules to include in the detector version.",
			"routing": {
				"send": {
					"property": "rules",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Detector Version"
					]
				}
			}
		},
		{
			"displayName": "Model Versions",
			"name": "modelVersions",
			"type": "json",
			"default": "[\n  {\n    \"modelType\": {},\n    \"modelVersionNumber\": {},\n    \"arn\": {}\n  }\n]",
			"description": "The model versions to include in the detector version.",
			"routing": {
				"send": {
					"property": "modelVersions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Detector Version"
					]
				}
			}
		},
		{
			"displayName": "Rule Execution Mode",
			"name": "ruleExecutionMode",
			"type": "options",
			"default": "ALL_MATCHED",
			"description": "<p>The rule execution mode for the rules included in the detector version.</p> <p>You can define and edit the rule mode at the detector version level, when it is in draft status.</p> <p>If you specify <code>FIRST_MATCHED</code>, Amazon Fraud Detector evaluates rules sequentially, first to last, stopping at the first matched rule. Amazon Fraud dectector then provides the outcomes for that single rule.</p> <p>If you specifiy <code>ALL_MATCHED</code>, Amazon Fraud Detector evaluates all rules and returns the outcomes for all matched rules. </p> <p>The default behavior is <code>FIRST_MATCHED</code>.</p>",
			"options": [
				{
					"name": "ALL MATCHED",
					"value": "ALL_MATCHED"
				},
				{
					"name": "FIRST MATCHED",
					"value": "FIRST_MATCHED"
				}
			],
			"routing": {
				"send": {
					"property": "ruleExecutionMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Detector Version"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "A collection of key and value pairs.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Detector Version"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Detector Version"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.CreateList",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create List"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.CreateList",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Create List",
					"value": "AWSHawksNestServiceFacade.CreateList"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create List"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": " The name of the list. ",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create List"
					]
				}
			}
		},
		{
			"displayName": "Elements",
			"name": "elements",
			"type": "json",
			"default": "[\n  null\n]",
			"description": " The names of the elements, if providing. You can also create an empty list and add elements later using the <a href=\"https://docs.aws.amazon.com/frauddetector/latest/api/API_Updatelist.html\">UpdateList</a> API. ",
			"routing": {
				"send": {
					"property": "elements",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create List"
					]
				}
			}
		},
		{
			"displayName": "Variable Type",
			"name": "variableType",
			"type": "string",
			"default": "",
			"description": " The variable type of the list. You can only assign the variable type with String data type. For more information, see <a href=\"https://docs.aws.amazon.com/frauddetector/latest/ug/create-a-variable.html#variable-types\">Variable types</a>. ",
			"routing": {
				"send": {
					"property": "variableType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create List"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": " The description of the list. ",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create List"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": " A collection of the key and value pairs. ",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create List"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create List"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.CreateModel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Model"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.CreateModel",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Create Model",
					"value": "AWSHawksNestServiceFacade.CreateModel"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Model"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Model ID",
			"name": "modelId",
			"type": "string",
			"default": "",
			"description": "The model ID.",
			"routing": {
				"send": {
					"property": "modelId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Model"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Model Type",
			"name": "modelType",
			"type": "options",
			"default": "ONLINE_FRAUD_INSIGHTS",
			"description": "The model type. ",
			"options": [
				{
					"name": "ONLINE FRAUD INSIGHTS",
					"value": "ONLINE_FRAUD_INSIGHTS"
				},
				{
					"name": "TRANSACTION FRAUD INSIGHTS",
					"value": "TRANSACTION_FRAUD_INSIGHTS"
				},
				{
					"name": "ACCOUNT TAKEOVER INSIGHTS",
					"value": "ACCOUNT_TAKEOVER_INSIGHTS"
				}
			],
			"routing": {
				"send": {
					"property": "modelType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Model"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The model description. ",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Model"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Event Type Name",
			"name": "eventTypeName",
			"type": "string",
			"default": "",
			"description": "The name of the event type.",
			"routing": {
				"send": {
					"property": "eventTypeName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Model"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "A collection of key and value pairs.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Model"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Model"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.CreateModelVersion",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Model Version"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.CreateModelVersion",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Create Model Version",
					"value": "AWSHawksNestServiceFacade.CreateModelVersion"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Model Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Model ID",
			"name": "modelId",
			"type": "string",
			"default": "",
			"description": "The model ID. ",
			"routing": {
				"send": {
					"property": "modelId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Model Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Model Type",
			"name": "modelType",
			"type": "options",
			"default": "ONLINE_FRAUD_INSIGHTS",
			"description": "The model type.",
			"options": [
				{
					"name": "ONLINE FRAUD INSIGHTS",
					"value": "ONLINE_FRAUD_INSIGHTS"
				},
				{
					"name": "TRANSACTION FRAUD INSIGHTS",
					"value": "TRANSACTION_FRAUD_INSIGHTS"
				},
				{
					"name": "ACCOUNT TAKEOVER INSIGHTS",
					"value": "ACCOUNT_TAKEOVER_INSIGHTS"
				}
			],
			"routing": {
				"send": {
					"property": "modelType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Model Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Training Data Source",
			"name": "trainingDataSource",
			"type": "options",
			"default": "EXTERNAL_EVENTS",
			"description": "The training data source location in Amazon S3. ",
			"options": [
				{
					"name": "EXTERNAL EVENTS",
					"value": "EXTERNAL_EVENTS"
				},
				{
					"name": "INGESTED EVENTS",
					"value": "INGESTED_EVENTS"
				}
			],
			"routing": {
				"send": {
					"property": "trainingDataSource",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Model Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Training Data Schema",
			"name": "trainingDataSchema",
			"type": "json",
			"default": "{\n  \"modelVariables\": [\n    null\n  ],\n  \"labelSchema\": {\n    \"labelMapper\": {},\n    \"unlabeledEventsTreatment\": {}\n  }\n}",
			"description": "The training data schema.",
			"routing": {
				"send": {
					"property": "trainingDataSchema",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Model Version"
					]
				}
			}
		},
		{
			"displayName": "External Events Detail",
			"name": "externalEventsDetail",
			"type": "json",
			"default": "{\n  \"dataAccessRoleArn\": {}\n}",
			"description": "Details of the external events data used for model version training. Required if <code>trainingDataSource</code> is <code>EXTERNAL_EVENTS</code>.",
			"routing": {
				"send": {
					"property": "externalEventsDetail",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Model Version"
					]
				}
			}
		},
		{
			"displayName": "Ingested Events Detail",
			"name": "ingestedEventsDetail",
			"type": "json",
			"default": "{\n  \"ingestedEventsTimeWindow\": {\n    \"startTime\": {},\n    \"endTime\": {}\n  }\n}",
			"description": "Details of the ingested events data used for model version training. Required if <code>trainingDataSource</code> is <code>INGESTED_EVENTS</code>.",
			"routing": {
				"send": {
					"property": "ingestedEventsDetail",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Model Version"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "A collection of key and value pairs.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Model Version"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Model Version"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.CreateRule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rule"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.CreateRule",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Create Rule",
					"value": "AWSHawksNestServiceFacade.CreateRule"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Rule ID",
			"name": "ruleId",
			"type": "string",
			"default": "",
			"description": "The rule ID.",
			"routing": {
				"send": {
					"property": "ruleId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Detector ID",
			"name": "detectorId",
			"type": "string",
			"default": "",
			"description": "The detector ID for the rule's parent detector.",
			"routing": {
				"send": {
					"property": "detectorId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rule"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The rule description.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Expression",
			"name": "expression",
			"type": "string",
			"default": "",
			"description": "The rule expression.",
			"routing": {
				"send": {
					"property": "expression",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Language",
			"name": "language",
			"type": "options",
			"default": "DETECTORPL",
			"description": "The language of the rule.",
			"options": [
				{
					"name": "DETECTORPL",
					"value": "DETECTORPL"
				}
			],
			"routing": {
				"send": {
					"property": "language",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Outcomes",
			"name": "outcomes",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The outcome or outcomes returned when the rule expression matches.",
			"routing": {
				"send": {
					"property": "outcomes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rule"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "A collection of key and value pairs.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rule"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rule"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.CreateVariable",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Variable"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.CreateVariable",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Create Variable",
					"value": "AWSHawksNestServiceFacade.CreateVariable"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Variable"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the variable.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Variable"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Data Type",
			"name": "dataType",
			"type": "options",
			"default": "STRING",
			"description": "The data type.",
			"options": [
				{
					"name": "STRING",
					"value": "STRING"
				},
				{
					"name": "INTEGER",
					"value": "INTEGER"
				},
				{
					"name": "FLOAT",
					"value": "FLOAT"
				},
				{
					"name": "BOOLEAN",
					"value": "BOOLEAN"
				}
			],
			"routing": {
				"send": {
					"property": "dataType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Variable"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Data Source",
			"name": "dataSource",
			"type": "options",
			"default": "EVENT",
			"description": "The source of the data.",
			"options": [
				{
					"name": "EVENT",
					"value": "EVENT"
				},
				{
					"name": "MODEL SCORE",
					"value": "MODEL_SCORE"
				},
				{
					"name": "EXTERNAL MODEL SCORE",
					"value": "EXTERNAL_MODEL_SCORE"
				}
			],
			"routing": {
				"send": {
					"property": "dataSource",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Variable"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Default Value",
			"name": "defaultValue",
			"type": "string",
			"default": "",
			"description": "The default value for the variable when no value is received.",
			"routing": {
				"send": {
					"property": "defaultValue",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Variable"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Variable"
					]
				}
			}
		},
		{
			"displayName": "Variable Type",
			"name": "variableType",
			"type": "string",
			"default": "",
			"description": "<p>The variable type. For more information see <a href=\"https://docs.aws.amazon.com/frauddetector/latest/ug/create-a-variable.html#variable-types\">Variable types</a>. </p> <p>Valid Values: <code>AUTH_CODE | AVS | BILLING_ADDRESS_L1 | BILLING_ADDRESS_L2 | BILLING_CITY | BILLING_COUNTRY | BILLING_NAME | BILLING_PHONE | BILLING_STATE | BILLING_ZIP | CARD_BIN | CATEGORICAL | CURRENCY_CODE | EMAIL_ADDRESS | FINGERPRINT | FRAUD_LABEL | FREE_FORM_TEXT | IP_ADDRESS | NUMERIC | ORDER_ID | PAYMENT_TYPE | PHONE_NUMBER | PRICE | PRODUCT_CATEGORY | SHIPPING_ADDRESS_L1 | SHIPPING_ADDRESS_L2 | SHIPPING_CITY | SHIPPING_COUNTRY | SHIPPING_NAME | SHIPPING_PHONE | SHIPPING_STATE | SHIPPING_ZIP | USERAGENT</code> </p>",
			"routing": {
				"send": {
					"property": "variableType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Variable"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "A collection of key and value pairs.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Variable"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Variable"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.DeleteBatchImportJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Batch Import Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.DeleteBatchImportJob",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Delete Batch Import Job",
					"value": "AWSHawksNestServiceFacade.DeleteBatchImportJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Batch Import Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job ID",
			"name": "jobId",
			"type": "string",
			"default": "",
			"description": "The ID of the batch import job to delete. ",
			"routing": {
				"send": {
					"property": "jobId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Batch Import Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Batch Import Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.DeleteBatchPredictionJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Batch Prediction Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.DeleteBatchPredictionJob",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Delete Batch Prediction Job",
					"value": "AWSHawksNestServiceFacade.DeleteBatchPredictionJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Batch Prediction Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job ID",
			"name": "jobId",
			"type": "string",
			"default": "",
			"description": "The ID of the batch prediction job to delete.",
			"routing": {
				"send": {
					"property": "jobId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Batch Prediction Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Batch Prediction Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.DeleteDetector",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Detector"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.DeleteDetector",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Delete Detector",
					"value": "AWSHawksNestServiceFacade.DeleteDetector"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Detector"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Detector ID",
			"name": "detectorId",
			"type": "string",
			"default": "",
			"description": "The ID of the detector to delete.",
			"routing": {
				"send": {
					"property": "detectorId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Detector"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Detector"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.DeleteDetectorVersion",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Detector Version"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.DeleteDetectorVersion",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Delete Detector Version",
					"value": "AWSHawksNestServiceFacade.DeleteDetectorVersion"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Detector Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Detector ID",
			"name": "detectorId",
			"type": "string",
			"default": "",
			"description": "The ID of the parent detector for the detector version to delete.",
			"routing": {
				"send": {
					"property": "detectorId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Detector Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Detector Version ID",
			"name": "detectorVersionId",
			"type": "string",
			"default": "",
			"description": "The ID of the detector version to delete.",
			"routing": {
				"send": {
					"property": "detectorVersionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Detector Version"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Detector Version"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.DeleteEntityType",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Entity Type"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.DeleteEntityType",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Delete Entity Type",
					"value": "AWSHawksNestServiceFacade.DeleteEntityType"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Entity Type"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the entity type to delete.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Entity Type"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Entity Type"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.DeleteEvent",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Event"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.DeleteEvent",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Delete Event",
					"value": "AWSHawksNestServiceFacade.DeleteEvent"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Event"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Event ID",
			"name": "eventId",
			"type": "string",
			"default": "",
			"description": "The ID of the event to delete.",
			"routing": {
				"send": {
					"property": "eventId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Event"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Event Type Name",
			"name": "eventTypeName",
			"type": "string",
			"default": "",
			"description": "The name of the event type.",
			"routing": {
				"send": {
					"property": "eventTypeName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Event"
					]
				}
			}
		},
		{
			"displayName": "Delete Audit History",
			"name": "deleteAuditHistory",
			"type": "boolean",
			"default": true,
			"description": "Specifies whether or not to delete any predictions associated with the event.",
			"routing": {
				"send": {
					"property": "deleteAuditHistory",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Event"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Event"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.DeleteEventType",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Event Type"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.DeleteEventType",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Delete Event Type",
					"value": "AWSHawksNestServiceFacade.DeleteEventType"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Event Type"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the event type to delete.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Event Type"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Event Type"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.DeleteEventsByEventType",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Events By Event Type"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.DeleteEventsByEventType",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Delete Events By Event Type",
					"value": "AWSHawksNestServiceFacade.DeleteEventsByEventType"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Events By Event Type"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Event Type Name",
			"name": "eventTypeName",
			"type": "string",
			"default": "",
			"description": "The name of the event type.",
			"routing": {
				"send": {
					"property": "eventTypeName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Events By Event Type"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Events By Event Type"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.DeleteExternalModel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete External Model"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.DeleteExternalModel",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Delete External Model",
					"value": "AWSHawksNestServiceFacade.DeleteExternalModel"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete External Model"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Model Endpoint",
			"name": "modelEndpoint",
			"type": "string",
			"default": "",
			"description": "The endpoint of the Amazon Sagemaker model to delete.",
			"routing": {
				"send": {
					"property": "modelEndpoint",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete External Model"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete External Model"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.DeleteLabel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Label"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.DeleteLabel",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Delete Label",
					"value": "AWSHawksNestServiceFacade.DeleteLabel"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Label"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the label to delete.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Label"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Label"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.DeleteList",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete List"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.DeleteList",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Delete List",
					"value": "AWSHawksNestServiceFacade.DeleteList"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete List"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": " The name of the list to delete. ",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete List"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete List"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.DeleteModel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Model"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.DeleteModel",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Delete Model",
					"value": "AWSHawksNestServiceFacade.DeleteModel"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Model"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Model ID",
			"name": "modelId",
			"type": "string",
			"default": "",
			"description": "The model ID of the model to delete.",
			"routing": {
				"send": {
					"property": "modelId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Model"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Model Type",
			"name": "modelType",
			"type": "options",
			"default": "ONLINE_FRAUD_INSIGHTS",
			"description": "The model type of the model to delete.",
			"options": [
				{
					"name": "ONLINE FRAUD INSIGHTS",
					"value": "ONLINE_FRAUD_INSIGHTS"
				},
				{
					"name": "TRANSACTION FRAUD INSIGHTS",
					"value": "TRANSACTION_FRAUD_INSIGHTS"
				},
				{
					"name": "ACCOUNT TAKEOVER INSIGHTS",
					"value": "ACCOUNT_TAKEOVER_INSIGHTS"
				}
			],
			"routing": {
				"send": {
					"property": "modelType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Model"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Model"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.DeleteModelVersion",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Model Version"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.DeleteModelVersion",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Delete Model Version",
					"value": "AWSHawksNestServiceFacade.DeleteModelVersion"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Model Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Model ID",
			"name": "modelId",
			"type": "string",
			"default": "",
			"description": "The model ID of the model version to delete.",
			"routing": {
				"send": {
					"property": "modelId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Model Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Model Type",
			"name": "modelType",
			"type": "options",
			"default": "ONLINE_FRAUD_INSIGHTS",
			"description": "The model type of the model version to delete.",
			"options": [
				{
					"name": "ONLINE FRAUD INSIGHTS",
					"value": "ONLINE_FRAUD_INSIGHTS"
				},
				{
					"name": "TRANSACTION FRAUD INSIGHTS",
					"value": "TRANSACTION_FRAUD_INSIGHTS"
				},
				{
					"name": "ACCOUNT TAKEOVER INSIGHTS",
					"value": "ACCOUNT_TAKEOVER_INSIGHTS"
				}
			],
			"routing": {
				"send": {
					"property": "modelType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Model Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Model Version Number",
			"name": "modelVersionNumber",
			"type": "string",
			"default": "",
			"description": "The model version number of the model version to delete.",
			"routing": {
				"send": {
					"property": "modelVersionNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Model Version"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Model Version"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.DeleteOutcome",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Outcome"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.DeleteOutcome",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Delete Outcome",
					"value": "AWSHawksNestServiceFacade.DeleteOutcome"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Outcome"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the outcome to delete.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Outcome"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Outcome"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.DeleteRule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Rule"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.DeleteRule",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Delete Rule",
					"value": "AWSHawksNestServiceFacade.DeleteRule"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Rule",
			"name": "rule",
			"type": "json",
			"default": "{\n  \"ruleId\": {},\n  \"ruleVersion\": {}\n}",
			"description": "A rule.",
			"routing": {
				"send": {
					"property": "rule",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Rule"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Rule"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.DeleteVariable",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Variable"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.DeleteVariable",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Delete Variable",
					"value": "AWSHawksNestServiceFacade.DeleteVariable"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Variable"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the variable to delete.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Variable"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Variable"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.DescribeDetector",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Detector"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.DescribeDetector",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Describe Detector",
					"value": "AWSHawksNestServiceFacade.DescribeDetector"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Detector"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Detector ID",
			"name": "detectorId",
			"type": "string",
			"default": "",
			"description": "The detector ID.",
			"routing": {
				"send": {
					"property": "detectorId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Detector"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "The next token from the previous response.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Detector"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return for the request.",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Detector"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Detector"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.DescribeModelVersions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Model Versions"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Model Versions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Model Versions"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.DescribeModelVersions",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Describe Model Versions",
					"value": "AWSHawksNestServiceFacade.DescribeModelVersions"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Model Versions"
					]
				}
			}
		},
		{
			"displayName": "Model ID",
			"name": "modelId",
			"type": "string",
			"default": "",
			"description": "The model ID.",
			"routing": {
				"send": {
					"property": "modelId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Model Versions"
					]
				}
			}
		},
		{
			"displayName": "Model Version Number",
			"name": "modelVersionNumber",
			"type": "string",
			"default": "",
			"description": "The model version number.",
			"routing": {
				"send": {
					"property": "modelVersionNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Model Versions"
					]
				}
			}
		},
		{
			"displayName": "Model Type",
			"name": "modelType",
			"type": "options",
			"default": "ONLINE_FRAUD_INSIGHTS",
			"description": "The model type.",
			"options": [
				{
					"name": "ONLINE FRAUD INSIGHTS",
					"value": "ONLINE_FRAUD_INSIGHTS"
				},
				{
					"name": "TRANSACTION FRAUD INSIGHTS",
					"value": "TRANSACTION_FRAUD_INSIGHTS"
				},
				{
					"name": "ACCOUNT TAKEOVER INSIGHTS",
					"value": "ACCOUNT_TAKEOVER_INSIGHTS"
				}
			],
			"routing": {
				"send": {
					"property": "modelType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Model Versions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "The next token from the previous results.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Model Versions"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return.",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Model Versions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Model Versions"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.GetBatchImportJobs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Batch Import Jobs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Batch Import Jobs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Batch Import Jobs"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.GetBatchImportJobs",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Get Batch Import Jobs",
					"value": "AWSHawksNestServiceFacade.GetBatchImportJobs"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Batch Import Jobs"
					]
				}
			}
		},
		{
			"displayName": "Job ID",
			"name": "jobId",
			"type": "string",
			"default": "",
			"description": "The ID of the batch import job to get.",
			"routing": {
				"send": {
					"property": "jobId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Batch Import Jobs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of objects to return for request.",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Batch Import Jobs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "The next token from the previous request.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Batch Import Jobs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Batch Import Jobs"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.GetBatchPredictionJobs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Batch Prediction Jobs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Batch Prediction Jobs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Batch Prediction Jobs"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.GetBatchPredictionJobs",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Get Batch Prediction Jobs",
					"value": "AWSHawksNestServiceFacade.GetBatchPredictionJobs"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Batch Prediction Jobs"
					]
				}
			}
		},
		{
			"displayName": "Job ID",
			"name": "jobId",
			"type": "string",
			"default": "",
			"description": "The batch prediction job for which to get the details.",
			"routing": {
				"send": {
					"property": "jobId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Batch Prediction Jobs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of objects to return for the request.",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Batch Prediction Jobs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "The next token from the previous request.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Batch Prediction Jobs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Batch Prediction Jobs"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.GetDeleteEventsByEventTypeStatus",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Delete Events By Event Type Status"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.GetDeleteEventsByEventTypeStatus",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Get Delete Events By Event Type Status",
					"value": "AWSHawksNestServiceFacade.GetDeleteEventsByEventTypeStatus"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Delete Events By Event Type Status"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Event Type Name",
			"name": "eventTypeName",
			"type": "string",
			"default": "",
			"description": "Name of event type for which to get the deletion status.",
			"routing": {
				"send": {
					"property": "eventTypeName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Delete Events By Event Type Status"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Delete Events By Event Type Status"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.GetDetectorVersion",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Detector Version"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.GetDetectorVersion",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Get Detector Version",
					"value": "AWSHawksNestServiceFacade.GetDetectorVersion"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Detector Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Detector ID",
			"name": "detectorId",
			"type": "string",
			"default": "",
			"description": "The detector ID.",
			"routing": {
				"send": {
					"property": "detectorId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Detector Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Detector Version ID",
			"name": "detectorVersionId",
			"type": "string",
			"default": "",
			"description": "The detector version ID.",
			"routing": {
				"send": {
					"property": "detectorVersionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Detector Version"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Detector Version"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.GetDetectors",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Detectors"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Detectors"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Detectors"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.GetDetectors",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Get Detectors",
					"value": "AWSHawksNestServiceFacade.GetDetectors"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Detectors"
					]
				}
			}
		},
		{
			"displayName": "Detector ID",
			"name": "detectorId",
			"type": "string",
			"default": "",
			"description": "The detector ID.",
			"routing": {
				"send": {
					"property": "detectorId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Detectors"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "The next token for the subsequent request.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Detectors"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of objects to return for the request.",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Detectors"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Detectors"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.GetEntityTypes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Entity Types"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Entity Types"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Entity Types"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.GetEntityTypes",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Get Entity Types",
					"value": "AWSHawksNestServiceFacade.GetEntityTypes"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Entity Types"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Entity Types"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "The next token for the subsequent request.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Entity Types"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of objects to return for the request.",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Entity Types"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Entity Types"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.GetEvent",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Event"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.GetEvent",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Get Event",
					"value": "AWSHawksNestServiceFacade.GetEvent"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Event"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Event ID",
			"name": "eventId",
			"type": "string",
			"default": "",
			"description": "The ID of the event to retrieve.",
			"routing": {
				"send": {
					"property": "eventId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Event"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Event Type Name",
			"name": "eventTypeName",
			"type": "string",
			"default": "",
			"description": "The event type of the event to retrieve.",
			"routing": {
				"send": {
					"property": "eventTypeName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Event"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Event"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.GetEventPrediction",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Event Prediction"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.GetEventPrediction",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Get Event Prediction",
					"value": "AWSHawksNestServiceFacade.GetEventPrediction"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Event Prediction"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Detector ID",
			"name": "detectorId",
			"type": "string",
			"default": "",
			"description": "The detector ID.",
			"routing": {
				"send": {
					"property": "detectorId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Event Prediction"
					]
				}
			}
		},
		{
			"displayName": "Detector Version ID",
			"name": "detectorVersionId",
			"type": "string",
			"default": "",
			"description": "The detector version ID.",
			"routing": {
				"send": {
					"property": "detectorVersionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Event Prediction"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Event ID",
			"name": "eventId",
			"type": "string",
			"default": "",
			"description": "The unique ID used to identify the event.",
			"routing": {
				"send": {
					"property": "eventId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Event Prediction"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Event Type Name",
			"name": "eventTypeName",
			"type": "string",
			"default": "",
			"description": "The event type associated with the detector specified for the prediction.",
			"routing": {
				"send": {
					"property": "eventTypeName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Event Prediction"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Entities",
			"name": "entities",
			"type": "json",
			"default": "[\n  {\n    \"entityId\": {}\n  }\n]",
			"description": "The entity type (associated with the detector's event type) and specific entity ID representing who performed the event. If an entity id is not available, use \"UNKNOWN.\"",
			"routing": {
				"send": {
					"property": "entities",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Event Prediction"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Event Timestamp",
			"name": "eventTimestamp",
			"type": "string",
			"default": "",
			"description": "Timestamp that defines when the event under evaluation occurred. The timestamp must be specified using ISO 8601 standard in UTC.",
			"routing": {
				"send": {
					"property": "eventTimestamp",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Event Prediction"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Event Variables",
			"name": "eventVariables",
			"type": "json",
			"default": "{}",
			"description": "<p>Names of the event type's variables you defined in Amazon Fraud Detector to represent data elements and their corresponding values for the event you are sending for evaluation.</p> <important> <p>You must provide at least one eventVariable</p> </important> <p>To ensure most accurate fraud prediction and to simplify your data preparation, Amazon Fraud Detector will replace all missing variables or values as follows:</p> <p> <b>For Amazon Fraud Detector trained models:</b> </p> <p>If a null value is provided explicitly for a variable or if a variable is missing, model will replace the null value or the missing variable (no variable name in the eventVariables map) with calculated default mean/medians for numeric variables and with special values for categorical variables.</p> <p> <b>For imported SageMaker models:</b> </p> <p>If a null value is provided explicitly for a variable, the model and rules will use “null” as the value. If a variable is not provided (no variable name in the eventVariables map), model and rules will use the default value that is provided for the variable. </p>",
			"routing": {
				"send": {
					"property": "eventVariables",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Event Prediction"
					]
				}
			}
		},
		{
			"displayName": "External Model Endpoint Data Blobs",
			"name": "externalModelEndpointDataBlobs",
			"type": "json",
			"default": "{}",
			"description": "The Amazon SageMaker model endpoint input data blobs.",
			"routing": {
				"send": {
					"property": "externalModelEndpointDataBlobs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Event Prediction"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Event Prediction"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.GetEventPredictionMetadata",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Event Prediction Metadata"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.GetEventPredictionMetadata",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Get Event Prediction Metadata",
					"value": "AWSHawksNestServiceFacade.GetEventPredictionMetadata"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Event Prediction Metadata"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Event ID",
			"name": "eventId",
			"type": "string",
			"default": "",
			"description": " The event ID. ",
			"routing": {
				"send": {
					"property": "eventId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Event Prediction Metadata"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Event Type Name",
			"name": "eventTypeName",
			"type": "string",
			"default": "",
			"description": " The event type associated with the detector specified for the prediction. ",
			"routing": {
				"send": {
					"property": "eventTypeName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Event Prediction Metadata"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Detector ID",
			"name": "detectorId",
			"type": "string",
			"default": "",
			"description": " The detector ID. ",
			"routing": {
				"send": {
					"property": "detectorId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Event Prediction Metadata"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Detector Version ID",
			"name": "detectorVersionId",
			"type": "string",
			"default": "",
			"description": " The detector version ID. ",
			"routing": {
				"send": {
					"property": "detectorVersionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Event Prediction Metadata"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Prediction Timestamp",
			"name": "predictionTimestamp",
			"type": "string",
			"default": "",
			"description": "<p> The timestamp that defines when the prediction was generated. The timestamp must be specified using ISO 8601 standard in UTC.</p> <p>We recommend calling <a href=\"https://docs.aws.amazon.com/frauddetector/latest/api/API_ListEventPredictions.html\">ListEventPredictions</a> first, and using the <code>predictionTimestamp</code> value in the response to provide an accurate prediction timestamp value.</p>",
			"routing": {
				"send": {
					"property": "predictionTimestamp",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Event Prediction Metadata"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Event Prediction Metadata"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.GetEventTypes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Event Types"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Event Types"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Event Types"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.GetEventTypes",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Get Event Types",
					"value": "AWSHawksNestServiceFacade.GetEventTypes"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Event Types"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Event Types"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "The next token for the subsequent request.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Event Types"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of objects to return for the request.",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Event Types"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Event Types"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.GetExternalModels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get External Models"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get External Models"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get External Models"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.GetExternalModels",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Get External Models",
					"value": "AWSHawksNestServiceFacade.GetExternalModels"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get External Models"
					]
				}
			}
		},
		{
			"displayName": "Model Endpoint",
			"name": "modelEndpoint",
			"type": "string",
			"default": "",
			"description": "The Amazon SageMaker model endpoint.",
			"routing": {
				"send": {
					"property": "modelEndpoint",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get External Models"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "The next page token for the request.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get External Models"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of objects to return for the request.",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get External Models"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get External Models"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.GetKMSEncryptionKey",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get KMS Encryption Key"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.GetKMSEncryptionKey",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Get KMS Encryption Key",
					"value": "AWSHawksNestServiceFacade.GetKMSEncryptionKey"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get KMS Encryption Key"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get KMS Encryption Key"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.GetLabels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Labels"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Labels"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Labels"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.GetLabels",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Get Labels",
					"value": "AWSHawksNestServiceFacade.GetLabels"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Labels"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the label or labels to get.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Labels"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "The next token for the subsequent request.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Labels"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of objects to return for the request.",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Labels"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Labels"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.GetListElements",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get List Elements"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get List Elements"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get List Elements"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.GetListElements",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Get List Elements",
					"value": "AWSHawksNestServiceFacade.GetListElements"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get List Elements"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": " The name of the list. ",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get List Elements"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": " The next token for the subsequent request. ",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get List Elements"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": " The maximum number of objects to return for the request. ",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get List Elements"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get List Elements"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.GetListsMetadata",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Lists Metadata"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Lists Metadata"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Lists Metadata"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.GetListsMetadata",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Get Lists Metadata",
					"value": "AWSHawksNestServiceFacade.GetListsMetadata"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Lists Metadata"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": " The name of the list. ",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Lists Metadata"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": " The next token for the subsequent request. ",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Lists Metadata"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": " The maximum number of objects to return for the request. ",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Lists Metadata"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Lists Metadata"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.GetModelVersion",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Model Version"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.GetModelVersion",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Get Model Version",
					"value": "AWSHawksNestServiceFacade.GetModelVersion"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Model Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Model ID",
			"name": "modelId",
			"type": "string",
			"default": "",
			"description": "The model ID.",
			"routing": {
				"send": {
					"property": "modelId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Model Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Model Type",
			"name": "modelType",
			"type": "options",
			"default": "ONLINE_FRAUD_INSIGHTS",
			"description": "The model type.",
			"options": [
				{
					"name": "ONLINE FRAUD INSIGHTS",
					"value": "ONLINE_FRAUD_INSIGHTS"
				},
				{
					"name": "TRANSACTION FRAUD INSIGHTS",
					"value": "TRANSACTION_FRAUD_INSIGHTS"
				},
				{
					"name": "ACCOUNT TAKEOVER INSIGHTS",
					"value": "ACCOUNT_TAKEOVER_INSIGHTS"
				}
			],
			"routing": {
				"send": {
					"property": "modelType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Model Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Model Version Number",
			"name": "modelVersionNumber",
			"type": "string",
			"default": "",
			"description": "The model version number.",
			"routing": {
				"send": {
					"property": "modelVersionNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Model Version"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Model Version"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.GetModels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Models"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Models"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Models"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.GetModels",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Get Models",
					"value": "AWSHawksNestServiceFacade.GetModels"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Models"
					]
				}
			}
		},
		{
			"displayName": "Model ID",
			"name": "modelId",
			"type": "string",
			"default": "",
			"description": "The model ID.",
			"routing": {
				"send": {
					"property": "modelId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Models"
					]
				}
			}
		},
		{
			"displayName": "Model Type",
			"name": "modelType",
			"type": "options",
			"default": "ONLINE_FRAUD_INSIGHTS",
			"description": "The model type.",
			"options": [
				{
					"name": "ONLINE FRAUD INSIGHTS",
					"value": "ONLINE_FRAUD_INSIGHTS"
				},
				{
					"name": "TRANSACTION FRAUD INSIGHTS",
					"value": "TRANSACTION_FRAUD_INSIGHTS"
				},
				{
					"name": "ACCOUNT TAKEOVER INSIGHTS",
					"value": "ACCOUNT_TAKEOVER_INSIGHTS"
				}
			],
			"routing": {
				"send": {
					"property": "modelType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Models"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "The next token for the subsequent request.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Models"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of objects to return for the request. ",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Models"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Models"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.GetOutcomes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Outcomes"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Outcomes"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Outcomes"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.GetOutcomes",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Get Outcomes",
					"value": "AWSHawksNestServiceFacade.GetOutcomes"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Outcomes"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the outcome or outcomes to get.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Outcomes"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "The next page token for the request. ",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Outcomes"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of objects to return for the request. ",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Outcomes"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Outcomes"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.GetRules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Rules"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Rules"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Rules"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.GetRules",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Get Rules",
					"value": "AWSHawksNestServiceFacade.GetRules"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Rules"
					]
				}
			}
		},
		{
			"displayName": "Rule ID",
			"name": "ruleId",
			"type": "string",
			"default": "",
			"description": "The rule ID.",
			"routing": {
				"send": {
					"property": "ruleId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Rules"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Detector ID",
			"name": "detectorId",
			"type": "string",
			"default": "",
			"description": "The detector ID.",
			"routing": {
				"send": {
					"property": "detectorId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Rules"
					]
				}
			}
		},
		{
			"displayName": "Rule Version",
			"name": "ruleVersion",
			"type": "string",
			"default": "",
			"description": "The rule version.",
			"routing": {
				"send": {
					"property": "ruleVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Rules"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "The next page token.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Rules"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of rules to return for the request.",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Rules"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Rules"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.GetVariables",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Variables"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Variables"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Variables"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.GetVariables",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Get Variables",
					"value": "AWSHawksNestServiceFacade.GetVariables"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Variables"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the variable. ",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Variables"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "The next page token of the get variable request. ",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Variables"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": "The max size per page determined for the get variable request. ",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Variables"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Variables"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.ListEventPredictions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Event Predictions"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Event Predictions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Event Predictions"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.ListEventPredictions",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade List Event Predictions",
					"value": "AWSHawksNestServiceFacade.ListEventPredictions"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Event Predictions"
					]
				}
			}
		},
		{
			"displayName": "Event ID",
			"name": "eventId",
			"type": "json",
			"default": "{}",
			"description": " The event ID. ",
			"routing": {
				"send": {
					"property": "eventId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Event Predictions"
					]
				}
			}
		},
		{
			"displayName": "Event Type",
			"name": "eventType",
			"type": "json",
			"default": "{}",
			"description": " The event type associated with the detector. ",
			"routing": {
				"send": {
					"property": "eventType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Event Predictions"
					]
				}
			}
		},
		{
			"displayName": "Detector ID",
			"name": "detectorId",
			"type": "json",
			"default": "{}",
			"description": " The detector ID. ",
			"routing": {
				"send": {
					"property": "detectorId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Event Predictions"
					]
				}
			}
		},
		{
			"displayName": "Detector Version ID",
			"name": "detectorVersionId",
			"type": "json",
			"default": "{}",
			"description": " The detector version ID. ",
			"routing": {
				"send": {
					"property": "detectorVersionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Event Predictions"
					]
				}
			}
		},
		{
			"displayName": "Prediction Time Range",
			"name": "predictionTimeRange",
			"type": "json",
			"default": "{\n  \"endTime\": {}\n}",
			"description": " The time period for when the predictions were generated. ",
			"routing": {
				"send": {
					"property": "predictionTimeRange",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Event Predictions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": " Identifies the next page of results to return. Use the token to make the call again to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. ",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Event Predictions"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": " The maximum number of predictions to return for the request. ",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Event Predictions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Event Predictions"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.ListTagsForResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.ListTagsForResource",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade List Tags For Resource",
					"value": "AWSHawksNestServiceFacade.ListTagsForResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ARN",
			"name": "resourceARN",
			"type": "string",
			"default": "",
			"description": "The ARN that specifies the resource whose tags you want to list.",
			"routing": {
				"send": {
					"property": "resourceARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "The next token from the previous results.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of objects to return for the request. ",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.PutDetector",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Detector"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.PutDetector",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Put Detector",
					"value": "AWSHawksNestServiceFacade.PutDetector"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Detector"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Detector ID",
			"name": "detectorId",
			"type": "string",
			"default": "",
			"description": "The detector ID. ",
			"routing": {
				"send": {
					"property": "detectorId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Detector"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the detector.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Detector"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Event Type Name",
			"name": "eventTypeName",
			"type": "string",
			"default": "",
			"description": "The name of the event type.",
			"routing": {
				"send": {
					"property": "eventTypeName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Detector"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "A collection of key and value pairs.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Detector"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Detector"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.PutEntityType",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Entity Type"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.PutEntityType",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Put Entity Type",
					"value": "AWSHawksNestServiceFacade.PutEntityType"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Entity Type"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the entity type.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Entity Type"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Entity Type"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "A collection of key and value pairs.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Entity Type"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Entity Type"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.PutEventType",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Event Type"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.PutEventType",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Put Event Type",
					"value": "AWSHawksNestServiceFacade.PutEventType"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Event Type"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Event Type"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the event type.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Event Type"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Event Variables",
			"name": "eventVariables",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The event type variables.",
			"routing": {
				"send": {
					"property": "eventVariables",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Event Type"
					]
				}
			}
		},
		{
			"displayName": "Labels",
			"name": "labels",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The event type labels.",
			"routing": {
				"send": {
					"property": "labels",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Event Type"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Entity Types",
			"name": "entityTypes",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The entity type for the event type. Example entity types: customer, merchant, account.",
			"routing": {
				"send": {
					"property": "entityTypes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Event Type"
					]
				}
			}
		},
		{
			"displayName": "Event Ingestion",
			"name": "eventIngestion",
			"type": "options",
			"default": "ENABLED",
			"description": "Specifies if ingenstion is enabled or disabled.",
			"options": [
				{
					"name": "ENABLED",
					"value": "ENABLED"
				},
				{
					"name": "DISABLED",
					"value": "DISABLED"
				}
			],
			"routing": {
				"send": {
					"property": "eventIngestion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Event Type"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "A collection of key and value pairs.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Event Type"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Event Type"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.PutExternalModel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put External Model"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.PutExternalModel",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Put External Model",
					"value": "AWSHawksNestServiceFacade.PutExternalModel"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put External Model"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Model Endpoint",
			"name": "modelEndpoint",
			"type": "string",
			"default": "",
			"description": "The model endpoints name.",
			"routing": {
				"send": {
					"property": "modelEndpoint",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put External Model"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Model Source",
			"name": "modelSource",
			"type": "options",
			"default": "SAGEMAKER",
			"description": "The source of the model.",
			"options": [
				{
					"name": "SAGEMAKER",
					"value": "SAGEMAKER"
				}
			],
			"routing": {
				"send": {
					"property": "modelSource",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put External Model"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Invoke Model Endpoint Role Arn",
			"name": "invokeModelEndpointRoleArn",
			"type": "string",
			"default": "",
			"description": "The IAM role used to invoke the model endpoint.",
			"routing": {
				"send": {
					"property": "invokeModelEndpointRoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put External Model"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input Configuration",
			"name": "inputConfiguration",
			"type": "json",
			"default": "{\n  \"format\": {},\n  \"useEventVariables\": {},\n  \"jsonInputTemplate\": {},\n  \"csvInputTemplate\": {}\n}",
			"description": "The model endpoint input configuration.",
			"routing": {
				"send": {
					"property": "inputConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put External Model"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Output Configuration",
			"name": "outputConfiguration",
			"type": "json",
			"default": "{\n  \"jsonKeyToVariableMap\": {},\n  \"csvIndexToVariableMap\": {}\n}",
			"description": "The model endpoint output configuration.",
			"routing": {
				"send": {
					"property": "outputConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put External Model"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Model Endpoint Status",
			"name": "modelEndpointStatus",
			"type": "options",
			"default": "ASSOCIATED",
			"description": "The model endpoint’s status in Amazon Fraud Detector.",
			"options": [
				{
					"name": "ASSOCIATED",
					"value": "ASSOCIATED"
				},
				{
					"name": "DISSOCIATED",
					"value": "DISSOCIATED"
				}
			],
			"routing": {
				"send": {
					"property": "modelEndpointStatus",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put External Model"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "A collection of key and value pairs.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put External Model"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put External Model"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.PutKMSEncryptionKey",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put KMS Encryption Key"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.PutKMSEncryptionKey",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Put KMS Encryption Key",
					"value": "AWSHawksNestServiceFacade.PutKMSEncryptionKey"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put KMS Encryption Key"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Kms Encryption Key Arn",
			"name": "kmsEncryptionKeyArn",
			"type": "string",
			"default": "",
			"description": "<p>The KMS encryption key ARN.</p> <p>The KMS key must be single-Region key. Amazon Fraud Detector does not support multi-Region KMS key.</p>",
			"routing": {
				"send": {
					"property": "kmsEncryptionKeyArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put KMS Encryption Key"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put KMS Encryption Key"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.PutLabel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Label"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.PutLabel",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Put Label",
					"value": "AWSHawksNestServiceFacade.PutLabel"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Label"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The label name.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Label"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The label description.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Label"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "<p/>",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Label"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Label"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.PutOutcome",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Outcome"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.PutOutcome",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Put Outcome",
					"value": "AWSHawksNestServiceFacade.PutOutcome"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Outcome"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the outcome.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Outcome"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The outcome description.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Outcome"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "A collection of key and value pairs.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Outcome"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Outcome"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.SendEvent",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Send Event"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.SendEvent",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Send Event",
					"value": "AWSHawksNestServiceFacade.SendEvent"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Send Event"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Event ID",
			"name": "eventId",
			"type": "string",
			"default": "",
			"description": "The event ID to upload.",
			"routing": {
				"send": {
					"property": "eventId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Send Event"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Event Type Name",
			"name": "eventTypeName",
			"type": "string",
			"default": "",
			"description": "The event type name of the event.",
			"routing": {
				"send": {
					"property": "eventTypeName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Send Event"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Event Timestamp",
			"name": "eventTimestamp",
			"type": "string",
			"default": "",
			"description": "The timestamp that defines when the event under evaluation occurred. The timestamp must be specified using ISO 8601 standard in UTC.",
			"routing": {
				"send": {
					"property": "eventTimestamp",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Send Event"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Event Variables",
			"name": "eventVariables",
			"type": "json",
			"default": "{}",
			"description": "Names of the event type's variables you defined in Amazon Fraud Detector to represent data elements and their corresponding values for the event you are sending for evaluation.",
			"routing": {
				"send": {
					"property": "eventVariables",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Send Event"
					]
				}
			}
		},
		{
			"displayName": "Assigned Label",
			"name": "assignedLabel",
			"type": "string",
			"default": "",
			"description": "The label to associate with the event. Required if specifying <code>labelTimestamp</code>.",
			"routing": {
				"send": {
					"property": "assignedLabel",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Send Event"
					]
				}
			}
		},
		{
			"displayName": "Label Timestamp",
			"name": "labelTimestamp",
			"type": "string",
			"default": "",
			"description": "The timestamp associated with the label. Required if specifying <code>assignedLabel</code>.",
			"routing": {
				"send": {
					"property": "labelTimestamp",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Send Event"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Entities",
			"name": "entities",
			"type": "json",
			"default": "[\n  {\n    \"entityId\": {}\n  }\n]",
			"description": "An array of entities.",
			"routing": {
				"send": {
					"property": "entities",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Send Event"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Send Event"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.TagResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.TagResource",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Tag Resource",
					"value": "AWSHawksNestServiceFacade.TagResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ARN",
			"name": "resourceARN",
			"type": "string",
			"default": "",
			"description": "The resource ARN.",
			"routing": {
				"send": {
					"property": "resourceARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "The tags to assign to the resource.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.UntagResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.UntagResource",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Untag Resource",
					"value": "AWSHawksNestServiceFacade.UntagResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ARN",
			"name": "resourceARN",
			"type": "string",
			"default": "",
			"description": "The ARN of the resource from which to remove the tag.",
			"routing": {
				"send": {
					"property": "resourceARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tag Keys",
			"name": "tagKeys",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The resource ARN.",
			"routing": {
				"send": {
					"property": "tagKeys",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.UpdateDetectorVersion",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Detector Version"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.UpdateDetectorVersion",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Update Detector Version",
					"value": "AWSHawksNestServiceFacade.UpdateDetectorVersion"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Detector Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Detector ID",
			"name": "detectorId",
			"type": "string",
			"default": "",
			"description": "The parent detector ID for the detector version you want to update.",
			"routing": {
				"send": {
					"property": "detectorId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Detector Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Detector Version ID",
			"name": "detectorVersionId",
			"type": "string",
			"default": "",
			"description": "The detector version ID. ",
			"routing": {
				"send": {
					"property": "detectorVersionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Detector Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "External Model Endpoints",
			"name": "externalModelEndpoints",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The Amazon SageMaker model endpoints to include in the detector version.",
			"routing": {
				"send": {
					"property": "externalModelEndpoints",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Detector Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Rules",
			"name": "rules",
			"type": "json",
			"default": "[\n  {\n    \"ruleId\": {},\n    \"ruleVersion\": {}\n  }\n]",
			"description": "The rules to include in the detector version.",
			"routing": {
				"send": {
					"property": "rules",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Detector Version"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The detector version description. ",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Detector Version"
					]
				}
			}
		},
		{
			"displayName": "Model Versions",
			"name": "modelVersions",
			"type": "json",
			"default": "[\n  {\n    \"modelType\": {},\n    \"modelVersionNumber\": {},\n    \"arn\": {}\n  }\n]",
			"description": "The model versions to include in the detector version.",
			"routing": {
				"send": {
					"property": "modelVersions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Detector Version"
					]
				}
			}
		},
		{
			"displayName": "Rule Execution Mode",
			"name": "ruleExecutionMode",
			"type": "options",
			"default": "ALL_MATCHED",
			"description": "<p>The rule execution mode to add to the detector.</p> <p>If you specify <code>FIRST_MATCHED</code>, Amazon Fraud Detector evaluates rules sequentially, first to last, stopping at the first matched rule. Amazon Fraud dectector then provides the outcomes for that single rule.</p> <p>If you specifiy <code>ALL_MATCHED</code>, Amazon Fraud Detector evaluates all rules and returns the outcomes for all matched rules. You can define and edit the rule mode at the detector version level, when it is in draft status.</p> <p>The default behavior is <code>FIRST_MATCHED</code>.</p>",
			"options": [
				{
					"name": "ALL MATCHED",
					"value": "ALL_MATCHED"
				},
				{
					"name": "FIRST MATCHED",
					"value": "FIRST_MATCHED"
				}
			],
			"routing": {
				"send": {
					"property": "ruleExecutionMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Detector Version"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Detector Version"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.UpdateDetectorVersionMetadata",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Detector Version Metadata"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.UpdateDetectorVersionMetadata",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Update Detector Version Metadata",
					"value": "AWSHawksNestServiceFacade.UpdateDetectorVersionMetadata"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Detector Version Metadata"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Detector ID",
			"name": "detectorId",
			"type": "string",
			"default": "",
			"description": "The detector ID.",
			"routing": {
				"send": {
					"property": "detectorId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Detector Version Metadata"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Detector Version ID",
			"name": "detectorVersionId",
			"type": "string",
			"default": "",
			"description": "The detector version ID. ",
			"routing": {
				"send": {
					"property": "detectorVersionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Detector Version Metadata"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Detector Version Metadata"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Detector Version Metadata"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.UpdateDetectorVersionStatus",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Detector Version Status"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.UpdateDetectorVersionStatus",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Update Detector Version Status",
					"value": "AWSHawksNestServiceFacade.UpdateDetectorVersionStatus"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Detector Version Status"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Detector ID",
			"name": "detectorId",
			"type": "string",
			"default": "",
			"description": "The detector ID. ",
			"routing": {
				"send": {
					"property": "detectorId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Detector Version Status"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Detector Version ID",
			"name": "detectorVersionId",
			"type": "string",
			"default": "",
			"description": "The detector version ID. ",
			"routing": {
				"send": {
					"property": "detectorVersionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Detector Version Status"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Status",
			"name": "status",
			"type": "options",
			"default": "DRAFT",
			"description": "<p>The new status.</p> <p>The only supported values are <code>ACTIVE</code> and <code>INACTIVE</code> </p>",
			"options": [
				{
					"name": "DRAFT",
					"value": "DRAFT"
				},
				{
					"name": "ACTIVE",
					"value": "ACTIVE"
				},
				{
					"name": "INACTIVE",
					"value": "INACTIVE"
				}
			],
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Detector Version Status"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Detector Version Status"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.UpdateEventLabel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Event Label"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.UpdateEventLabel",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Update Event Label",
					"value": "AWSHawksNestServiceFacade.UpdateEventLabel"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Event Label"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Event ID",
			"name": "eventId",
			"type": "string",
			"default": "",
			"description": "The ID of the event associated with the label to update.",
			"routing": {
				"send": {
					"property": "eventId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Event Label"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Event Type Name",
			"name": "eventTypeName",
			"type": "string",
			"default": "",
			"description": "The event type of the event associated with the label to update.",
			"routing": {
				"send": {
					"property": "eventTypeName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Event Label"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assigned Label",
			"name": "assignedLabel",
			"type": "string",
			"default": "",
			"description": "The new label to assign to the event.",
			"routing": {
				"send": {
					"property": "assignedLabel",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Event Label"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Label Timestamp",
			"name": "labelTimestamp",
			"type": "string",
			"default": "",
			"description": "The timestamp associated with the label. The timestamp must be specified using ISO 8601 standard in UTC. ",
			"routing": {
				"send": {
					"property": "labelTimestamp",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Event Label"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Event Label"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.UpdateList",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update List"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.UpdateList",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Update List",
					"value": "AWSHawksNestServiceFacade.UpdateList"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update List"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": " The name of the list to update. ",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update List"
					]
				}
			}
		},
		{
			"displayName": "Elements",
			"name": "elements",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p> One or more list elements to add or replace. If you are providing the elements, make sure to specify the <code>updateMode</code> to use. </p> <p>If you are deleting all elements from the list, use <code>REPLACE</code> for the <code>updateMode</code> and provide an empty list (0 elements).</p>",
			"routing": {
				"send": {
					"property": "elements",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update List"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": " The new description. ",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update List"
					]
				}
			}
		},
		{
			"displayName": "Update Mode",
			"name": "updateMode",
			"type": "options",
			"default": "REPLACE",
			"description": "<p> The update mode (type). </p> <ul> <li> <p>Use <code>APPEND</code> if you are adding elements to the list.</p> </li> <li> <p>Use <code>REPLACE</code> if you replacing existing elements in the list.</p> </li> <li> <p>Use <code>REMOVE</code> if you are removing elements from the list.</p> </li> </ul>",
			"options": [
				{
					"name": "REPLACE",
					"value": "REPLACE"
				},
				{
					"name": "APPEND",
					"value": "APPEND"
				},
				{
					"name": "REMOVE",
					"value": "REMOVE"
				}
			],
			"routing": {
				"send": {
					"property": "updateMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update List"
					]
				}
			}
		},
		{
			"displayName": "Variable Type",
			"name": "variableType",
			"type": "string",
			"default": "",
			"description": "<p> The variable type you want to assign to the list. </p> <note> <p>You cannot update a variable type of a list that already has a variable type assigned to it. You can assign a variable type to a list only if the list does not already have a variable type.</p> </note>",
			"routing": {
				"send": {
					"property": "variableType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update List"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update List"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.UpdateModel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Model"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.UpdateModel",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Update Model",
					"value": "AWSHawksNestServiceFacade.UpdateModel"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Model"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Model ID",
			"name": "modelId",
			"type": "string",
			"default": "",
			"description": "The model ID.",
			"routing": {
				"send": {
					"property": "modelId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Model"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Model Type",
			"name": "modelType",
			"type": "options",
			"default": "ONLINE_FRAUD_INSIGHTS",
			"description": "The model type.",
			"options": [
				{
					"name": "ONLINE FRAUD INSIGHTS",
					"value": "ONLINE_FRAUD_INSIGHTS"
				},
				{
					"name": "TRANSACTION FRAUD INSIGHTS",
					"value": "TRANSACTION_FRAUD_INSIGHTS"
				},
				{
					"name": "ACCOUNT TAKEOVER INSIGHTS",
					"value": "ACCOUNT_TAKEOVER_INSIGHTS"
				}
			],
			"routing": {
				"send": {
					"property": "modelType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Model"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The new model description.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Model"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Model"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.UpdateModelVersion",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Model Version"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.UpdateModelVersion",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Update Model Version",
					"value": "AWSHawksNestServiceFacade.UpdateModelVersion"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Model Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Model ID",
			"name": "modelId",
			"type": "string",
			"default": "",
			"description": "The model ID.",
			"routing": {
				"send": {
					"property": "modelId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Model Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Model Type",
			"name": "modelType",
			"type": "options",
			"default": "ONLINE_FRAUD_INSIGHTS",
			"description": "The model type.",
			"options": [
				{
					"name": "ONLINE FRAUD INSIGHTS",
					"value": "ONLINE_FRAUD_INSIGHTS"
				},
				{
					"name": "TRANSACTION FRAUD INSIGHTS",
					"value": "TRANSACTION_FRAUD_INSIGHTS"
				},
				{
					"name": "ACCOUNT TAKEOVER INSIGHTS",
					"value": "ACCOUNT_TAKEOVER_INSIGHTS"
				}
			],
			"routing": {
				"send": {
					"property": "modelType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Model Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Major Version Number",
			"name": "majorVersionNumber",
			"type": "string",
			"default": "",
			"description": "The major version number.",
			"routing": {
				"send": {
					"property": "majorVersionNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Model Version"
					]
				}
			}
		},
		{
			"displayName": "External Events Detail",
			"name": "externalEventsDetail",
			"type": "json",
			"default": "{\n  \"dataAccessRoleArn\": {}\n}",
			"description": "The details of the external events data used for training the model version. Required if <code>trainingDataSource</code> is <code>EXTERNAL_EVENTS</code>.",
			"routing": {
				"send": {
					"property": "externalEventsDetail",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Model Version"
					]
				}
			}
		},
		{
			"displayName": "Ingested Events Detail",
			"name": "ingestedEventsDetail",
			"type": "json",
			"default": "{\n  \"ingestedEventsTimeWindow\": {\n    \"startTime\": {},\n    \"endTime\": {}\n  }\n}",
			"description": "The details of the ingested event used for training the model version. Required if your <code>trainingDataSource</code> is <code>INGESTED_EVENTS</code>.",
			"routing": {
				"send": {
					"property": "ingestedEventsDetail",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Model Version"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "A collection of key and value pairs.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Model Version"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Model Version"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.UpdateModelVersionStatus",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Model Version Status"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.UpdateModelVersionStatus",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Update Model Version Status",
					"value": "AWSHawksNestServiceFacade.UpdateModelVersionStatus"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Model Version Status"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Model ID",
			"name": "modelId",
			"type": "string",
			"default": "",
			"description": "The model ID of the model version to update.",
			"routing": {
				"send": {
					"property": "modelId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Model Version Status"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Model Type",
			"name": "modelType",
			"type": "options",
			"default": "ONLINE_FRAUD_INSIGHTS",
			"description": "The model type.",
			"options": [
				{
					"name": "ONLINE FRAUD INSIGHTS",
					"value": "ONLINE_FRAUD_INSIGHTS"
				},
				{
					"name": "TRANSACTION FRAUD INSIGHTS",
					"value": "TRANSACTION_FRAUD_INSIGHTS"
				},
				{
					"name": "ACCOUNT TAKEOVER INSIGHTS",
					"value": "ACCOUNT_TAKEOVER_INSIGHTS"
				}
			],
			"routing": {
				"send": {
					"property": "modelType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Model Version Status"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Model Version Number",
			"name": "modelVersionNumber",
			"type": "string",
			"default": "",
			"description": "The model version number.",
			"routing": {
				"send": {
					"property": "modelVersionNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Model Version Status"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Status",
			"name": "status",
			"type": "options",
			"default": "ACTIVE",
			"description": "The model version status.",
			"options": [
				{
					"name": "ACTIVE",
					"value": "ACTIVE"
				},
				{
					"name": "INACTIVE",
					"value": "INACTIVE"
				},
				{
					"name": "TRAINING CANCELLED",
					"value": "TRAINING_CANCELLED"
				}
			],
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Model Version Status"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Model Version Status"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.UpdateRuleMetadata",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rule Metadata"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.UpdateRuleMetadata",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Update Rule Metadata",
					"value": "AWSHawksNestServiceFacade.UpdateRuleMetadata"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rule Metadata"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Rule",
			"name": "rule",
			"type": "json",
			"default": "{\n  \"ruleId\": {},\n  \"ruleVersion\": {}\n}",
			"description": "The rule to update.",
			"routing": {
				"send": {
					"property": "rule",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rule Metadata"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The rule description.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rule Metadata"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rule Metadata"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.UpdateRuleVersion",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rule Version"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.UpdateRuleVersion",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Update Rule Version",
					"value": "AWSHawksNestServiceFacade.UpdateRuleVersion"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rule Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Rule",
			"name": "rule",
			"type": "json",
			"default": "{\n  \"ruleId\": {},\n  \"ruleVersion\": {}\n}",
			"description": "The rule to update.",
			"routing": {
				"send": {
					"property": "rule",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rule Version"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rule Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Expression",
			"name": "expression",
			"type": "string",
			"default": "",
			"description": "The rule expression.",
			"routing": {
				"send": {
					"property": "expression",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rule Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Language",
			"name": "language",
			"type": "options",
			"default": "DETECTORPL",
			"description": "The language.",
			"options": [
				{
					"name": "DETECTORPL",
					"value": "DETECTORPL"
				}
			],
			"routing": {
				"send": {
					"property": "language",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rule Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Outcomes",
			"name": "outcomes",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The outcomes.",
			"routing": {
				"send": {
					"property": "outcomes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rule Version"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "The tags to assign to the rule version.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rule Version"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rule Version"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSHawksNestServiceFacade.UpdateVariable",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Variable"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSHawksNestServiceFacade.UpdateVariable",
			"type": "options",
			"options": [
				{
					"name": "AWS Hawks Nest Service Facade Update Variable",
					"value": "AWSHawksNestServiceFacade.UpdateVariable"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Variable"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the variable.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Variable"
					]
				}
			}
		},
		{
			"displayName": "Default Value",
			"name": "defaultValue",
			"type": "string",
			"default": "",
			"description": "The new default value of the variable.",
			"routing": {
				"send": {
					"property": "defaultValue",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Variable"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The new description.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Variable"
					]
				}
			}
		},
		{
			"displayName": "Variable Type",
			"name": "variableType",
			"type": "string",
			"default": "",
			"description": "The variable type. For more information see <a href=\"https://docs.aws.amazon.com/frauddetector/latest/ug/create-a-variable.html#variable-types\">Variable types</a>.",
			"routing": {
				"send": {
					"property": "variableType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Variable"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Variable"
					]
				}
			}
		},
];
