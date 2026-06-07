# TransactionsApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**apiTransactionsGet**](#apitransactionsget) | **GET** /api/transactions | Returns transaction history using server-side pagination and optional status, type and date filters.|
|[**apiTransactionsIdAuditGet**](#apitransactionsidauditget) | **GET** /api/transactions/{id}/audit | Returns the audit trail for a transaction.|
|[**apiTransactionsIdCompletePatch**](#apitransactionsidcompletepatch) | **PATCH** /api/transactions/{id}/complete | Completes a pending transaction and updates balances atomically.|
|[**apiTransactionsIdGet**](#apitransactionsidget) | **GET** /api/transactions/{id} | Returns a transaction detail including audit log entries.|
|[**apiTransactionsIdRejectPatch**](#apitransactionsidrejectpatch) | **PATCH** /api/transactions/{id}/reject | Rejects a pending transaction without changing account balances.|
|[**apiTransactionsPost**](#apitransactionspost) | **POST** /api/transactions | Registers a pending transaction. Balances are not updated until the transaction is completed.|

# **apiTransactionsGet**
> TransactionResponsePagedResult apiTransactionsGet()


### Example

```typescript
import {
    TransactionsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new TransactionsApi(configuration);

let page: number; // (optional) (default to 1)
let pageSize: number; // (optional) (default to 10)
let status: TransactionStatus; // (optional) (default to undefined)
let type: TransactionType; // (optional) (default to undefined)
let fromDate: string; // (optional) (default to undefined)
let toDate: string; // (optional) (default to undefined)

const { status, data } = await apiInstance.apiTransactionsGet(
    page,
    pageSize,
    status,
    type,
    fromDate,
    toDate
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **page** | [**number**] |  | (optional) defaults to 1|
| **pageSize** | [**number**] |  | (optional) defaults to 10|
| **status** | **TransactionStatus** |  | (optional) defaults to undefined|
| **type** | **TransactionType** |  | (optional) defaults to undefined|
| **fromDate** | [**string**] |  | (optional) defaults to undefined|
| **toDate** | [**string**] |  | (optional) defaults to undefined|


### Return type

**TransactionResponsePagedResult**

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: text/plain, application/json, text/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **apiTransactionsIdAuditGet**
> Array<AuditLogResponse> apiTransactionsIdAuditGet()


### Example

```typescript
import {
    TransactionsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new TransactionsApi(configuration);

let id: string; // (default to undefined)

const { status, data } = await apiInstance.apiTransactionsIdAuditGet(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] |  | defaults to undefined|


### Return type

**Array<AuditLogResponse>**

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: text/plain, application/json, text/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**404** | Not Found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **apiTransactionsIdCompletePatch**
> TransactionDetailResponse apiTransactionsIdCompletePatch()


### Example

```typescript
import {
    TransactionsApi,
    Configuration,
    ChangeTransactionStatusRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new TransactionsApi(configuration);

let id: string; // (default to undefined)
let changeTransactionStatusRequest: ChangeTransactionStatusRequest; // (optional)

const { status, data } = await apiInstance.apiTransactionsIdCompletePatch(
    id,
    changeTransactionStatusRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **changeTransactionStatusRequest** | **ChangeTransactionStatusRequest**|  | |
| **id** | [**string**] |  | defaults to undefined|


### Return type

**TransactionDetailResponse**

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: application/json, text/json, application/*+json
 - **Accept**: text/plain, application/json, text/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**404** | Not Found |  -  |
|**409** | Conflict |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **apiTransactionsIdGet**
> TransactionDetailResponse apiTransactionsIdGet()


### Example

```typescript
import {
    TransactionsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new TransactionsApi(configuration);

let id: string; // (default to undefined)

const { status, data } = await apiInstance.apiTransactionsIdGet(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] |  | defaults to undefined|


### Return type

**TransactionDetailResponse**

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: text/plain, application/json, text/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**404** | Not Found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **apiTransactionsIdRejectPatch**
> TransactionDetailResponse apiTransactionsIdRejectPatch()


### Example

```typescript
import {
    TransactionsApi,
    Configuration,
    ChangeTransactionStatusRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new TransactionsApi(configuration);

let id: string; // (default to undefined)
let changeTransactionStatusRequest: ChangeTransactionStatusRequest; // (optional)

const { status, data } = await apiInstance.apiTransactionsIdRejectPatch(
    id,
    changeTransactionStatusRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **changeTransactionStatusRequest** | **ChangeTransactionStatusRequest**|  | |
| **id** | [**string**] |  | defaults to undefined|


### Return type

**TransactionDetailResponse**

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: application/json, text/json, application/*+json
 - **Accept**: text/plain, application/json, text/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**404** | Not Found |  -  |
|**409** | Conflict |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **apiTransactionsPost**
> TransactionResponse apiTransactionsPost()


### Example

```typescript
import {
    TransactionsApi,
    Configuration,
    CreateTransactionRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new TransactionsApi(configuration);

let createTransactionRequest: CreateTransactionRequest; // (optional)

const { status, data } = await apiInstance.apiTransactionsPost(
    createTransactionRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **createTransactionRequest** | **CreateTransactionRequest**|  | |


### Return type

**TransactionResponse**

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: application/json, text/json, application/*+json
 - **Accept**: text/plain, application/json, text/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | Created |  -  |
|**400** | Bad Request |  -  |
|**409** | Conflict |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

