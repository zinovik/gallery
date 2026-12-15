interface Props {
  description: string;
  tags?: string[];
}

export const FileDescription = ({ description, tags }: Props) => (
  <p
    style={{
      color: 'darkgray',
      fontSize: '90%',
      marginTop: 0,
      textAlign: 'center',
    }}
  >
    {description} {tags?.map((tag) => `#${tag}`).join(' ')}
  </p>
);
