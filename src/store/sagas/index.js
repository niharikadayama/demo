import { call, put, takeLeading } from 'redux-saga/effects';

function* startScreenShareSaga() {
  try {
    const stream = yield call(getDisplayMedia);
    yield put({ type: 'screenShare/startSuccess', payload: stream });
  } catch (error) {
    yield put({ type: 'screenShare/startFailure', payload: error.message });
  }
}

function getDisplayMedia() {
  return navigator.mediaDevices.getDisplayMedia({
    video: {
      mediaSource: 'screen',
      width: { ideal: 1920 },
      height: { ideal: 1080 }
    },
    audio: false,
  });
}

export default function* rootSaga() {
  yield takeLeading('SCREEN_SHARE_REQUEST', startScreenShareSaga);
}