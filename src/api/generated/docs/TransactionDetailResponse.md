# TransactionDetailResponse


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **string** |  | [optional] [default to undefined]
**sourceAccountId** | **string** |  | [optional] [default to undefined]
**sourceAccountNumber** | **string** |  | [optional] [default to undefined]
**destinationAccountId** | **string** |  | [optional] [default to undefined]
**destinationAccountNumber** | **string** |  | [optional] [default to undefined]
**type** | [**TransactionType**](TransactionType.md) |  | [optional] [default to undefined]
**amount** | **number** |  | [optional] [default to undefined]
**status** | [**TransactionStatus**](TransactionStatus.md) |  | [optional] [default to undefined]
**createdAt** | **string** |  | [optional] [default to undefined]
**updatedAt** | **string** |  | [optional] [default to undefined]
**completedAt** | **string** |  | [optional] [default to undefined]
**auditLogs** | [**Array&lt;AuditLogResponse&gt;**](AuditLogResponse.md) |  | [optional] [default to undefined]

## Example

```typescript
import { TransactionDetailResponse } from './api';

const instance: TransactionDetailResponse = {
    id,
    sourceAccountId,
    sourceAccountNumber,
    destinationAccountId,
    destinationAccountNumber,
    type,
    amount,
    status,
    createdAt,
    updatedAt,
    completedAt,
    auditLogs,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
