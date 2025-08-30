import React, { Component } from 'react';
import NewsItem from './NewsItem';
import PropTypes from 'prop-types';
import InfiniteScroll from 'react-infinite-scroll-component';

export default class News extends Component {
  static defaultProps = {
    country: 'us',
    category: 'general',
  };

  static propTypes = {
    country: PropTypes.string,
    category: PropTypes.string,
  };

  constructor() {
    super();
    this.state = {
      articles: [],
      page: 1,
    };
  }

  async componentDidMount() {
    this.fetchData();
  }

  fetchData = async () => {
    const { country, category } = this.props;
    const { page } = this.state;
    let url = `https://newsapi.org/v2/top-headlines?country=${country}&category=${category}&page=${page}&apiKey=967b833ebbdd4045977ab4d063e5eee5`;
    let data = await fetch(url);
    let parsedData = await data.json();
    this.setState({ articles: parsedData.articles });
  };

  fetchMoreData = async () => {
    this.setState({ page: this.state.page + 1 }, async () => {
      const { country, category } = this.props;
      let url = `https://newsapi.org/v2/top-headlines?country=${country}&category=${category}&page=${this.state.page}&apiKey=967b833ebbdd4045977ab4d063e5eee5`;
      let data = await fetch(url);
      let parsedData = await data.json();
      this.setState({ articles: this.state.articles.concat(parsedData.articles) });
    });
  };

  render() {
    return (
      <div className="container my-3">
        <h1 className="text-center">Top Headlines</h1>
        <InfiniteScroll
          dataLength={this.state.articles.length}
          next={this.fetchMoreData}
          hasMore={true}
          loader={<h4>Loading...</h4>}
        >
          <div className="row my-3">
            {this.state.articles.map((element) => {
              return (
                <div className="col-md-4" key={element.url}>
                  <NewsItem
                    title={element.title}
                    description={element.description}
                    imageUrl={element.urlToImage}
                    newsUrl={element.url}
                    author={element.author}
                    date={element.publishedAt}
                    source={element.source.name}
                  />
                </div>
              );
            })}
          </div>
        </InfiniteScroll>
      </div>
    );
  }
}
