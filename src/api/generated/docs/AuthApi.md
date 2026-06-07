# AuthApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**apiAuthTestTokenPost**](#apiauthtesttokenpost) | **POST** /api/auth/test-token | Creates a development JWT for testing protected endpoints.|

# **apiAuthTestTokenPost**
> TokenResponse apiAuthTestTokenPost()


### Example

```typescript
import {
    AuthApi,
    Configuration,
    TestTokenRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new AuthApi(configuration);

let testTokenRequest: TestTokenRequest; // (optional)

const { status, data } = await apiInstance.apiAuthTestTokenPost(
    testTokenRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **testTokenRequest** | **TestTokenRequest**|  | |


### Return type

**TokenResponse**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json, text/json, application/*+json
 - **Accept**: text/plain, application/json, text/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**400** | Bad Request |  -  |
|**401** | Unauthorized |  -  |
|**404** | Not Found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

