function getPublishedArticles(response) {
  return response.data.filter((article) => article.status == 'published');
}

function toArticleSummary(article) {
  return {
    id: article.id,
    title: article.title,
    authorName: article.author.name,
    views: article.stats.views,
  };
}

function normalizeArticles(response){
  const publishedArticles = getPublishedArticles(response);

  return publishedArticles.map((article) => toArticleSummary(article));
}


const apiResponse = {
  data: [
    {
      id: 'a1',
      title: 'Learning Kobol',
      status: 'published',
      author: { name: 'Izu Kamiya' },
      stats: { views: 1200 },
    },
    {
      id: 'a2',
      title: 'Drawing Pixel Arts',
      status: 'draft',
      author: { name: 'Kazane Ayumu' },
      stats: { views: 900 },
    },
    {
      id: 'a3',
      title: 'Loops Basic',
      status: 'published',
      author: { name: 'Cris Riffo' },
      stats: { views: 90 },
    },
  ],
  meta: {
    total: 3,
  },
};

console.log(normalizeArticles(apiResponse));
console.log(getPublishedArticles(apiResponse).length);
console.log(toArticleSummary(apiResponse.data[0]));
