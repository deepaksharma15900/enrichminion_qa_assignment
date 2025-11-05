# Bug Report - Enrich Minion

This document lists confirmed and probable issues discovered during UI/API exploration with Root Cause Analysis and suggested fixes.

## BUG-001 - Signup accepts weak passwords (no enforcement)
- **Severity:** Major
- **Steps to Reproduce:**
```
1. Navigate to /signup
2. Enter name and valid email
3. Enter password '123' and submit
```
- **Expected Result:** Client-side & server-side validation prevent weak passwords
- **Actual Result:** Account created with weak password
- **Evidence:** Network POST /api/auth/signup; Screenshot: Signup_WeakPassword.png
- **Root Cause:** Both
- **Suggested Fix:** Add client-side validation and enforce server-side password policy

## BUG-002 - API returns 200 for error cases
- **Severity:** Major
- **Steps to Reproduce:**
```
Send malformed request to /api/enrich/lookup
```
- **Expected Result:** 400 Bad Request with structured error
- **Actual Result:** 200 OK with {status:'error', message:'...'}
- **Evidence:** Enrich_InvalidPayload.har
- **Root Cause:** Backend
- **Suggested Fix:** Standardize error handling and HTTP status codes

## BUG-003 - Bulk CSV upload lacks job progress
- **Severity:** Minor
- **Steps to Reproduce:**
```
Upload large CSV and submit
```
- **Expected Result:** Progress bar, jobId, polling updates
- **Actual Result:** No progress indicator shown; UI ambiguous
- **Evidence:** ScreenRecording_BulkUpload.mp4
- **Root Cause:** Frontend
- **Suggested Fix:** Implement job UI and polling

## BUG-004 - Invalid email format accepted in Verification input
- **Severity:** Major
- **Steps to Reproduce:**
```
Enter 'user@' and submit
```
- **Expected Result:** Client-side validation blocks request
- **Actual Result:** Request sent; API 400 and UI shows generic error
- **Evidence:** Verify_InvalidEmail.har
- **Root Cause:** Frontend/Backend
- **Suggested Fix:** Add client-side validation; backend return descriptive errors

## BUG-005 - Protected routes cached after logout
- **Severity:** Major
- **Steps to Reproduce:**
```
Login → Logout → Browser Back
```
- **Expected Result:** Protected pages inaccessible
- **Actual Result:** Protected content visible from cache
- **Evidence:** Console logs show missing auth checks
- **Root Cause:** Frontend
- **Suggested Fix:** Invalidate cache on logout and verify auth on mount

## BUG-006 - Inconsistent API error schemas
- **Severity:** Medium
- **Steps to Reproduce:**
```
Trigger errors across endpoints
```
- **Expected Result:** Unified error schema
- **Actual Result:** Different schemas returned
- **Evidence:** API_ErrorSchema_Comparison.xlsx
- **Root Cause:** Backend
- **Suggested Fix:** Introduce centralized error middleware

## BUG-007 - Rate limit 429 not surfaced to user
- **Severity:** Low
- **Steps to Reproduce:**
```
Trigger many verify requests
```
- **Expected Result:** UI shows retry-after guidance
- **Actual Result:** UI shows generic failure
- **Evidence:** Network 429 logs
- **Root Cause:** Frontend
- **Suggested Fix:** Display Retry-After and disable actions temporarily

## BUG-008 - Missing ARIA labels on key controls
- **Severity:** Minor
- **Steps to Reproduce:**
```
Inspect accessibility attributes
```
- **Expected Result:** ARIA labels present
- **Actual Result:** Multiple controls missing ARIA labels
- **Evidence:** Accessibility_Audit_Report.txt
- **Root Cause:** Frontend
- **Suggested Fix:** Add ARIA labels and run accessibility tests

## BUG-009 - Third-party provider timeouts cause 500
- **Severity:** Major
- **Steps to Reproduce:**
```
Simulate provider timeout
```
- **Expected Result:** Partial result + warning or graceful retry
- **Actual Result:** 500 server error
- **Evidence:** Provider timeout logs
- **Root Cause:** Backend
- **Suggested Fix:** Add retries/circuit breaker and meaningful error propagation

## BUG-010 - PII printed in console logs
- **Severity:** Critical
- **Steps to Reproduce:**
```
Inspect console during enrichment
```
- **Expected Result:** No PII in logs
- **Actual Result:** Full emails printed in console
- **Evidence:** ConsoleLogs_PII.txt
- **Root Cause:** Frontend
- **Suggested Fix:** Remove PII logs; mask data in logs

