import { useEffect, useState } from 'react';
import { supabase } from '@/db/supabase';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function DiagnosticPage() {
  const [results, setResults] = useState<any>({});
  const [loading, setLoading] = useState(false);

  const runDiagnostics = async () => {
    setLoading(true);
    const diagnostics: any = {};

    // Test 1: Check Supabase connection
    diagnostics.supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
    diagnostics.hasAnonKey = !!import.meta.env.VITE_SUPABASE_ANON_KEY;

    // Test 2: Check auth session
    const { data: sessionData } = await supabase.auth.getSession();
    diagnostics.isAuthenticated = !!sessionData.session;
    diagnostics.currentUser = sessionData.session?.user?.email || 'Not logged in';
    diagnostics.userId = sessionData.session?.user?.id || 'N/A';

    // Test 3: Try to fetch profiles
    const { data: profiles, error: profilesError } = await supabase
      .from('profiles')
      .select('*');
    diagnostics.profilesCount = profiles?.length || 0;
    diagnostics.profilesError = profilesError?.message || null;
    diagnostics.profiles = profiles || [];

    // Test 4: Try to fetch remarks
    const { data: remarks, error: remarksError } = await supabase
      .from('admin_remarks')
      .select('*');
    diagnostics.remarksCount = remarks?.length || 0;
    diagnostics.remarksError = remarksError?.message || null;
    diagnostics.remarks = remarks || [];

    // Test 5: If authenticated, try to fetch user's remarks
    if (sessionData.session?.user?.id) {
      const { data: userRemarks, error: userRemarksError } = await supabase
        .from('admin_remarks')
        .select('*')
        .eq('user_id', sessionData.session.user.id);
      diagnostics.userRemarksCount = userRemarks?.length || 0;
      diagnostics.userRemarksError = userRemarksError?.message || null;
      diagnostics.userRemarks = userRemarks || [];
    }

    // Test 6: Check tables exist
    const { data: tables, error: tablesError } = await supabase
      .from('profiles')
      .select('id')
      .limit(1);
    diagnostics.tablesExist = !tablesError || tablesError.code !== '42P01';

    setResults(diagnostics);
    setLoading(false);
  };

  useEffect(() => {
    runDiagnostics();
  }, []);

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Database Diagnostics</h1>
        <Button onClick={runDiagnostics} disabled={loading}>
          {loading ? 'Running...' : 'Refresh'}
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Connection Info</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <div className="font-semibold">Supabase URL:</div>
            <div className="font-mono text-sm">{results.supabaseUrl}</div>
            
            <div className="font-semibold">Has Anon Key:</div>
            <div>{results.hasAnonKey ? '✅ Yes' : '❌ No'}</div>
            
            <div className="font-semibold">Tables Exist:</div>
            <div>{results.tablesExist ? '✅ Yes' : '❌ No'}</div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Authentication Status</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <div className="font-semibold">Authenticated:</div>
            <div>{results.isAuthenticated ? '✅ Yes' : '❌ No'}</div>
            
            <div className="font-semibold">Current User:</div>
            <div className="font-mono text-sm">{results.currentUser}</div>
            
            <div className="font-semibold">User ID:</div>
            <div className="font-mono text-sm break-all">{results.userId}</div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Profiles Table</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <div className="font-semibold">Profiles Found:</div>
            <div>{results.profilesCount}</div>
            
            <div className="font-semibold">Error:</div>
            <div className="text-red-500">{results.profilesError || 'None'}</div>
          </div>
          
          {results.profiles && results.profiles.length > 0 && (
            <div className="mt-4">
              <div className="font-semibold mb-2">Profiles:</div>
              <pre className="bg-muted p-4 rounded text-xs overflow-auto">
                {JSON.stringify(results.profiles, null, 2)}
              </pre>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Admin Remarks Table</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <div className="font-semibold">Total Remarks:</div>
            <div>{results.remarksCount}</div>
            
            <div className="font-semibold">Error:</div>
            <div className="text-red-500">{results.remarksError || 'None'}</div>
            
            {results.isAuthenticated && (
              <>
                <div className="font-semibold">Your Remarks:</div>
                <div>{results.userRemarksCount}</div>
                
                <div className="font-semibold">Your Remarks Error:</div>
                <div className="text-red-500">{results.userRemarksError || 'None'}</div>
              </>
            )}
          </div>
          
          {results.remarks && results.remarks.length > 0 && (
            <div className="mt-4">
              <div className="font-semibold mb-2">All Remarks:</div>
              <pre className="bg-muted p-4 rounded text-xs overflow-auto max-h-64">
                {JSON.stringify(results.remarks, null, 2)}
              </pre>
            </div>
          )}
          
          {results.userRemarks && results.userRemarks.length > 0 && (
            <div className="mt-4">
              <div className="font-semibold mb-2">Your Remarks:</div>
              <pre className="bg-muted p-4 rounded text-xs overflow-auto max-h-64">
                {JSON.stringify(results.userRemarks, null, 2)}
              </pre>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Raw Diagnostic Data</CardTitle>
        </CardHeader>
        <CardContent>
          <pre className="bg-muted p-4 rounded text-xs overflow-auto max-h-96">
            {JSON.stringify(results, null, 2)}
          </pre>
        </CardContent>
      </Card>
    </div>
  );
}
