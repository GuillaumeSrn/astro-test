<script>
  let { color } = $props();
  let cssStyle = $state(`border-color: ${color};padding: 10px 20px; border-radius: 5px; border-width: 1px; border-style: solid;`);
  let isLiked = $state(false);
  let count = $state(0);
  let derived = $derived(count * 2);

  $effect(() => {
    console.log(derived);
  });

  const toggleLike = () => {
    count++;
  };
</script>

<button style={cssStyle} onclick={toggleLike}>
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-heart"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
  <span>{count}</span>
</button>

<style>
  button {
    transition: all 0.2s ease;
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 100px;
    cursor: pointer;
  }
  button:hover {
    box-shadow: 0 0 10px 0 rgba(0, 0, 0, 0.2);  
  }
  span {
    font-size: 12px;
    color: #666;
  }
</style>
