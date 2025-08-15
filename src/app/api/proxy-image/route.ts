import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const imageUrl = searchParams.get('url');

    if (!imageUrl) {
      return new NextResponse('Missing image URL', { status: 400 });
    }

    // Валидация URL для безопасности
    const url = new URL(imageUrl);
    const allowedDomains = ['test.pavlovdd.ru', 'pavlovdd.ru', 'picsum.photos'];
    
    console.log('Proxy request:', {
      originalUrl: imageUrl,
      hostname: url.hostname,
      allowedDomains,
      isAllowed: allowedDomains.includes(url.hostname)
    });
    
    if (!allowedDomains.includes(url.hostname)) {
      console.log('Domain not allowed:', url.hostname);
      return new NextResponse(`Domain not allowed: ${url.hostname}`, { status: 403 });
    }

    console.log('Fetching image from:', imageUrl);

    // Загружаем изображение
    const imageResponse = await fetch(imageUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
      },
    });

    if (!imageResponse.ok) {
      console.log('Image fetch failed:', imageResponse.status, imageResponse.statusText);
      return new NextResponse('Image not found', { status: imageResponse.status });
    }

    console.log('Image fetched successfully');

    // Получаем данные изображения
    const imageBuffer = await imageResponse.arrayBuffer();
    const contentType = imageResponse.headers.get('content-type') || 'image/jpeg';

    // Возвращаем изображение с правильными заголовками
    return new NextResponse(imageBuffer, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=3600, s-maxage=3600', // Кэширование на 1 час
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET',
        'Access-Control-Allow-Headers': 'Content-Type',
      },
    });

  } catch (error) {
    console.error('Proxy image error:', error);
    return new NextResponse('Internal server error', { status: 500 });
  }
}

// Обработка OPTIONS запросов для CORS
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}
