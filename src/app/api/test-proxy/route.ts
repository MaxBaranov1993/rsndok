import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const testUrl = searchParams.get('url') || 'https://picsum.photos/200/200';

    console.log('Test proxy request for:', testUrl);

    // Валидация URL для безопасности
    const url = new URL(testUrl);
    const allowedDomains = ['test.pavlovdd.ru', 'pavlovdd.ru', 'picsum.photos'];
    
    console.log('Domain check:', {
      hostname: url.hostname,
      allowedDomains,
      isAllowed: allowedDomains.includes(url.hostname)
    });
    
    if (!allowedDomains.includes(url.hostname)) {
      return NextResponse.json({
        error: 'Domain not allowed',
        hostname: url.hostname,
        allowedDomains
      }, { status: 403 });
    }

    // Тестируем загрузку изображения
    const response = await fetch(testUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
      },
    });

    if (!response.ok) {
      return NextResponse.json({
        error: 'Image fetch failed',
        status: response.status,
        statusText: response.statusText
      }, { status: response.status });
    }

    const contentType = response.headers.get('content-type');
    const contentLength = response.headers.get('content-length');

    return NextResponse.json({
      success: true,
      url: testUrl,
      hostname: url.hostname,
      contentType,
      contentLength,
      status: response.status
    });

  } catch (error) {
    console.error('Test proxy error:', error);
    return NextResponse.json({
      error: 'Internal server error',
      message: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}
