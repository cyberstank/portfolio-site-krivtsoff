const CV_FILENAME = 'Krivtsov Stanislav_Frontend developer_CV.pdf';

/**
 * Downloads the CV PDF through a temporary anchor.
 * @returns Nothing.
 */
export const downloadCv = (): void => {
  const link = document.createElement('a');
  link.href = process.env.NEXT_PUBLIC_LINK_CV_DOWNLOAD || `/${CV_FILENAME}`;
  link.download = CV_FILENAME;
  link.target = '_blank';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
