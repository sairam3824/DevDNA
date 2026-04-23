import { NextRequest, NextResponse } from 'next/server';
import { fetchAllGitHubData } from '@/lib/github';
import { analyzeGitHubData } from '@/lib/analyzer';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const username = searchParams.get('username');

  if (!username) {
    return NextResponse.json(
      { error: 'Username is required' },
      { status: 400 }
    );
  }

  try {
    const githubData = await fetchAllGitHubData(username);
    const profile = analyzeGitHubData(githubData);

    return NextResponse.json(profile);
  } catch (error) {
    console.error('Error analyzing GitHub data:', error);
    return NextResponse.json(
      { error: 'Failed to analyze GitHub profile. User may not exist.' },
      { status: 500 }
    );
  }
}
